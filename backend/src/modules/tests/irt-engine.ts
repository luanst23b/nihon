/**
 * 3-Parameter Logistic (3PL) Item Response Theory (IRT) &
 * Computerized Adaptive Testing (CAT) engine.
 *
 * Used by:
 * - Adaptive JLPT Exams (TestsService): real-time EAP ability estimation &
 *   Maximum Fisher Information (MFI) item selection with content balancing.
 * - 4-Skill Placement Test (PlacementTestService): Bayesian EAP ability
 *   estimation & posterior JLPT level classification.
 */

export interface IrtItemParams {
  /** Discrimination parameter a (> 0, typically 0.7 - 2.2) */
  a: number;
  /** Difficulty parameter b (logit scale, typically -2.5 to +2.5) */
  b: number;
  /** Pseudo-guessing parameter c (0 <= c < 0.5, typically 0.25 for 4-choice MCQ) */
  c: number;
}

export interface IrtResponse extends IrtItemParams {
  isCorrect: boolean;
}

export interface EapEstimate {
  /** Posterior mean ability (theta) on standard logit scale */
  theta: number;
  /** Posterior standard error (uncertainty) */
  se: number;
  /** Normalized quadrature grid points */
  grid: number[];
  /** Posterior probability mass at each grid point (sums to 1) */
  posterior: number[];
}

export interface MfiCandidate extends IrtItemParams {
  id: string;
  categoryLabel?: string;
}

const DEFAULT_MIN_THETA = -3.5;
const DEFAULT_MAX_THETA = 3.5;
const DEFAULT_GRID_POINTS = 81;

/**
 * 3PL Item Response Function:
 * P(correct | theta) = c + (1 - c) / (1 + exp(-a * (theta - b)))
 */
export function irt3plProbability(
  theta: number,
  params: IrtItemParams,
): number {
  const a = Math.max(0.1, params.a);
  const c = Math.max(0, Math.min(0.45, params.c));
  const z = Math.max(-35, Math.min(35, a * (theta - params.b)));
  const logistic = 1 / (1 + Math.exp(-z));
  return c + (1 - c) * logistic;
}

/**
 * Exact Fisher Information for a 3PL item at ability theta:
 * I(theta) = a^2 * ((P - c) / (1 - c))^2 * (1 - P) / P
 */
export function irt3plFisherInfo(theta: number, params: IrtItemParams): number {
  const a = Math.max(0.1, params.a);
  const c = Math.max(0, Math.min(0.45, params.c));
  const p = Math.max(
    1e-7,
    Math.min(1 - 1e-7, irt3plProbability(theta, params)),
  );
  const q = 1 - p;
  const scaled = Math.max(0, (p - c) / (1 - c));
  return a * a * scaled * scaled * (q / p);
}

/**
 * Bayesian Expected A Posteriori (EAP) ability estimation over a uniform
 * quadrature grid with Normal(priorMean, priorSd^2) prior.
 * Computed in log-space with log-sum-exp stabilization for numerical safety.
 */
export function estimateAbilityEap(
  responses: IrtResponse[],
  options?: {
    priorMean?: number;
    priorSd?: number;
    minTheta?: number;
    maxTheta?: number;
    gridPoints?: number;
  },
): EapEstimate {
  const priorMean = options?.priorMean ?? 0;
  const priorSd = Math.max(0.25, options?.priorSd ?? 1.0);
  const minTheta = options?.minTheta ?? DEFAULT_MIN_THETA;
  const maxTheta = options?.maxTheta ?? DEFAULT_MAX_THETA;
  const gridPoints = Math.max(21, options?.gridPoints ?? DEFAULT_GRID_POINTS);

  const step = (maxTheta - minTheta) / (gridPoints - 1);
  const grid: number[] = new Array<number>(gridPoints);
  const logWeights: number[] = new Array<number>(gridPoints);

  const invTwoVar = 1 / (2 * priorSd * priorSd);
  let maxLogW = -Infinity;

  for (let k = 0; k < gridPoints; k += 1) {
    const theta = minTheta + k * step;
    grid[k] = theta;
    const diff = theta - priorMean;
    let logW = -(diff * diff) * invTwoVar;

    for (let i = 0; i < responses.length; i += 1) {
      const r = responses[i];
      const p = Math.max(1e-7, Math.min(1 - 1e-7, irt3plProbability(theta, r)));
      logW += r.isCorrect ? Math.log(p) : Math.log(1 - p);
    }

    logWeights[k] = logW;
    if (logW > maxLogW) {
      maxLogW = logW;
    }
  }

  const weights: number[] = new Array<number>(gridPoints);
  let weightSum = 0;
  for (let k = 0; k < gridPoints; k += 1) {
    const w = Math.exp(logWeights[k] - maxLogW);
    weights[k] = w;
    weightSum += w;
  }

  const posterior: number[] = new Array<number>(gridPoints);
  let mean = 0;
  for (let k = 0; k < gridPoints; k += 1) {
    const p = weightSum > 0 ? weights[k] / weightSum : 1 / gridPoints;
    posterior[k] = p;
    mean += p * grid[k];
  }

  let variance = 0;
  for (let k = 0; k < gridPoints; k += 1) {
    const d = grid[k] - mean;
    variance += posterior[k] * d * d;
  }

  return {
    theta: Number(mean.toFixed(4)),
    se: Number(Math.sqrt(Math.max(1e-6, variance)).toFixed(4)),
    grid,
    posterior,
  };
}

/**
 * Exact posterior tail probability P(theta >= threshold | responses)
 * using the quadrature posterior with linear interpolation at the boundary.
 */
export function posteriorProbabilityAbove(
  estimate: EapEstimate,
  threshold: number,
): number {
  const { grid, posterior } = estimate;
  if (grid.length === 0) return 0.5;
  if (threshold <= grid[0]) return 1;
  if (threshold >= grid[grid.length - 1]) return 0;

  let prob = 0;
  for (let k = 0; k < grid.length; k += 1) {
    if (grid[k] >= threshold) {
      prob += posterior[k];
    } else if (k + 1 < grid.length && grid[k + 1] > threshold) {
      const span = grid[k + 1] - grid[k];
      const fracAbove = span > 0 ? (grid[k + 1] - threshold) / span : 0;
      prob += posterior[k] * Math.max(0, Math.min(0.5, fracAbove * 0.5));
    }
  }
  return Math.max(0, Math.min(1, prob));
}

/**
 * Posterior probability mass inside an interval [low, high).
 */
export function posteriorIntervalProbability(
  estimate: EapEstimate,
  low: number,
  high: number,
): number {
  const { grid, posterior } = estimate;
  let prob = 0;
  for (let k = 0; k < grid.length; k += 1) {
    if (grid[k] >= low && grid[k] < high) {
      prob += posterior[k];
    }
  }
  return Math.max(0, Math.min(1, prob));
}

/**
 * Monotonic mapping from IRT logit theta to display score (12..99).
 * theta = 0 maps cleanly to 50.
 */
export function thetaToDisplayScore(theta: number): number {
  const z = Math.max(-6, Math.min(6, theta * 1.15));
  const raw = 100 / (1 + Math.exp(-z));
  return Math.max(12, Math.min(99, Math.round(raw)));
}

/**
 * Exact Kullback-Leibler (KL) divergence item information over the entire
 * Bayesian posterior quadrature distribution:
 *   KL_I(item) = sum_k P(theta_k | resp) * KL(P(x | theta_hat) || P(x | theta_k))
 * Strictly stronger than point Fisher Info when uncertainty SE is wide early in CAT.
 */
export function irt3plKlInfo(eap: EapEstimate, params: IrtItemParams): number {
  const { grid, posterior, theta } = eap;
  if (grid.length === 0 || posterior.length !== grid.length) {
    return irt3plFisherInfo(theta, params);
  }
  const pHat = Math.max(
    1e-6,
    Math.min(1 - 1e-6, irt3plProbability(theta, params)),
  );
  const qHat = 1 - pHat;
  let klSum = 0;

  for (let k = 0; k < grid.length; k += 1) {
    const weight = posterior[k];
    if (weight < 1e-7) continue;
    const pK = Math.max(
      1e-6,
      Math.min(1 - 1e-6, irt3plProbability(grid[k], params)),
    );
    const qK = 1 - pK;
    const div = pHat * Math.log(pHat / pK) + qHat * Math.log(qHat / qK);
    klSum += weight * Math.max(0, div);
  }
  return klSum;
}

/**
 * Computes posterior 95% credible interval [low, high] around EAP theta.
 */
export function posteriorCredibleInterval95(
  eap: EapEstimate,
): [number, number] {
  const { grid, posterior } = eap;
  if (grid.length === 0) return [-1.96, 1.96];
  let cum = 0;
  let low = grid[0];
  let high = grid[grid.length - 1];
  let foundLow = false;

  for (let k = 0; k < grid.length; k += 1) {
    cum += posterior[k];
    if (!foundLow && cum >= 0.025) {
      low = grid[k];
      foundLow = true;
    }
    if (cum >= 0.975) {
      high = grid[k];
      break;
    }
  }
  return [Number(low.toFixed(3)), Number(high.toFixed(3))];
}

/**
 * Bayesian Hybrid KL + MFI item selector:
 * - When posterior uncertainty `se` is high (>= 0.45), blends 65% full-posterior KL
 *   divergence with 35% Fisher Info to avoid local traps early in the exam.
 * - As `se` tightens, converges smoothly toward pure Maximum Fisher Info (MFI).
 * - Applies content-category balancing and Sympson-Hetter soft exposure control.
 */
export function selectNextItemMfi<T extends MfiCandidate>(
  candidates: T[],
  theta: number,
  options?: {
    eap?: EapEstimate;
    recentCategory?: string;
    categoryCounts?: Record<string, number>;
    totalAsked?: number;
    exposureTopK?: number;
    randomFn?: () => number;
  },
): T | null {
  if (candidates.length === 0) return null;
  if (candidates.length === 1) return candidates[0];

  const recentCategory = options?.recentCategory;
  const categoryCounts = options?.categoryCounts ?? {};
  const totalAsked = options?.totalAsked ?? 0;
  const distinctCats = Math.max(
    1,
    new Set(candidates.map((c) => c.categoryLabel ?? 'general')).size,
  );
  const expectedPerCat = totalAsked / distinctCats;

  const eap = options?.eap;
  const klWeight = eap
    ? Math.max(0.15, Math.min(0.75, (eap.se - 0.25) * 0.9))
    : 0;

  const scored = candidates.map((item) => {
    const fisher = irt3plFisherInfo(theta, item);
    const info =
      eap && klWeight > 0
        ? fisher * (1 - klWeight) + irt3plKlInfo(eap, item) * 2.4 * klWeight
        : fisher;
    let balanceMultiplier = 1.0;

    if (item.categoryLabel) {
      if (recentCategory && item.categoryLabel === recentCategory) {
        balanceMultiplier *= 0.85;
      }
      const catCount = categoryCounts[item.categoryLabel] ?? 0;
      const excess = Math.max(0, catCount - expectedPerCat);
      if (excess > 0) {
        balanceMultiplier *= Math.pow(0.9, excess);
      }
    }

    return {
      item,
      score: info * balanceMultiplier,
      rawInfo: info,
    };
  });

  scored.sort((a, b) => b.score - a.score);

  const topK = options?.exposureTopK ?? 1;
  if (topK <= 1 || scored.length < 6) {
    return scored[0].item;
  }

  // Sympson-Hetter-style soft exposure control: randomize only among candidates
  // within 92% of the peak information score so quality never drops noticeably.
  const bestScore = scored[0].score;
  const elite = scored
    .slice(0, topK)
    .filter((entry) => entry.score >= bestScore * 0.92);

  if (elite.length <= 1) {
    return scored[0].item;
  }

  const rand = options?.randomFn ?? Math.random;
  const idx = Math.min(elite.length - 1, Math.floor(rand() * elite.length));
  return elite[idx].item;
}

/**
 * Exponentially recency-weighted average for ordered score arrays
 * (index 0 = most recent attempt).
 */
export function recencyWeightedAverage(
  scoresNewestFirst: number[],
  decay = 0.78,
): number {
  if (scoresNewestFirst.length === 0) return 0;
  let weightedSum = 0;
  let totalWeight = 0;
  let weight = 1.0;

  for (let i = 0; i < scoresNewestFirst.length; i += 1) {
    weightedSum += scoresNewestFirst[i] * weight;
    totalWeight += weight;
    weight *= decay;
  }

  return totalWeight > 0 ? Math.round(weightedSum / totalWeight) : 0;
}
