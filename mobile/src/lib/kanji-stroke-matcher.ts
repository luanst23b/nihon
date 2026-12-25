export interface StrokePoint {
  x: number;
  y: number;
}

export interface StrokeEvaluation {
  matched: boolean;
  score: number;
  reason?: 'short' | 'start' | 'end' | 'shape';
}

export const KANJI_CANVAS_SIZE = 276;
export const KANJIVG_VIEWBOX = 109;
const RESAMPLE_COUNT = 16;

export function extractSvgStartPoint(
  svgPath: string,
  canvasSize = KANJI_CANVAS_SIZE,
): StrokePoint | null {
  const match = /[Mm]\s*(-?\d+(?:\.\d+)?)[,\s]+(-?\d+(?:\.\d+)?)/.exec(svgPath);
  if (!match) return null;
  const x = (Number.parseFloat(match[1]) * canvasSize) / KANJIVG_VIEWBOX;
  const y = (Number.parseFloat(match[2]) * canvasSize) / KANJIVG_VIEWBOX;
  if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
  return {
    x: Math.max(12, Math.min(canvasSize - 12, x)),
    y: Math.max(12, Math.min(canvasSize - 12, y)),
  };
}

export function pointsToSvgPath(points: StrokePoint[]): string {
  if (points.length === 0) return '';
  if (points.length === 1) {
    return `M ${points[0].x} ${points[0].y} L ${points[0].x + 0.5} ${points[0].y + 0.5}`;
  }
  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 1; i < points.length - 1; i += 1) {
    const midX = (points[i].x + points[i + 1].x) / 2;
    const midY = (points[i].y + points[i + 1].y) / 2;
    d += ` Q ${points[i].x.toFixed(1)} ${points[i].y.toFixed(1)} ${midX.toFixed(1)} ${midY.toFixed(1)}`;
  }
  const last = points[points.length - 1];
  d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
  return d;
}

function dist(a: StrokePoint, b: StrokePoint): number {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.hypot(dx, dy);
}

export function polylineLength(points: StrokePoint[]): number {
  let total = 0;
  for (let i = 1; i < points.length; i += 1) {
    total += dist(points[i - 1], points[i]);
  }
  return total;
}

export function resamplePolyline(
  points: StrokePoint[],
  count = RESAMPLE_COUNT,
): StrokePoint[] {
  if (points.length === 0) return [];
  if (points.length === 1 || count <= 1) {
    return Array.from({ length: count }, () => ({ ...points[0] }));
  }

  const totalLen = polylineLength(points);
  if (totalLen < 1e-4) {
    return Array.from({ length: count }, () => ({ ...points[0] }));
  }

  const step = totalLen / (count - 1);
  const out: StrokePoint[] = [{ ...points[0] }];
  let accumulated = 0;
  let prev = points[0];
  let idx = 1;

  while (idx < points.length) {
    const curr = points[idx];
    const segLen = dist(prev, curr);
    if (accumulated + segLen >= step) {
      const ratio = segLen > 1e-6 ? (step - accumulated) / segLen : 0;
      const interp = {
        x: prev.x + ratio * (curr.x - prev.x),
        y: prev.y + ratio * (curr.y - prev.y),
      };
      out.push(interp);
      prev = interp;
      accumulated = 0;
      if (out.length >= count) break;
    } else {
      accumulated += segLen;
      prev = curr;
      idx += 1;
    }
  }

  while (out.length < count) {
    const last = points[points.length - 1];
    out.push({ ...last });
  }
  return out;
}

function sampleCubicBezier(
  p0: StrokePoint,
  p1: StrokePoint,
  p2: StrokePoint,
  p3: StrokePoint,
  steps = 10,
): StrokePoint[] {
  const pts: StrokePoint[] = [];
  for (let i = 1; i <= steps; i += 1) {
    const t = i / steps;
    const mt = 1 - t;
    pts.push({
      x:
        mt * mt * mt * p0.x +
        3 * mt * mt * t * p1.x +
        3 * mt * t * t * p2.x +
        t * t * t * p3.x,
      y:
        mt * mt * mt * p0.y +
        3 * mt * mt * t * p1.y +
        3 * mt * t * t * p2.y +
        t * t * t * p3.y,
    });
  }
  return pts;
}

function sampleQuadBezier(
  p0: StrokePoint,
  p1: StrokePoint,
  p2: StrokePoint,
  steps = 8,
): StrokePoint[] {
  const pts: StrokePoint[] = [];
  for (let i = 1; i <= steps; i += 1) {
    const t = i / steps;
    const mt = 1 - t;
    pts.push({
      x: mt * mt * p0.x + 2 * mt * t * p1.x + t * t * p2.x,
      y: mt * mt * p0.y + 2 * mt * t * p1.y + t * t * p2.y,
    });
  }
  return pts;
}

/**
 * Sample points along a KanjiVG SVG path command string into canvas pixels.
 */
export function sampleSvgStrokePoints(
  svgPath: string,
  canvasSize: number,
): StrokePoint[] {
  if (!svgPath || typeof svgPath !== 'string') return [];
  const tokens = svgPath.match(
    /[MmLlHhVvCcSsQqTtZz]|[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?/g,
  );
  if (!tokens || tokens.length === 0) return [];

  const scale = canvasSize / KANJIVG_VIEWBOX;
  const pts: StrokePoint[] = [];
  let cx = 0;
  let cy = 0;
  let startX = 0;
  let startY = 0;
  let lastCtrlX = 0;
  let lastCtrlY = 0;
  let lastCmd = '';
  let cmd = '';
  let i = 0;

  const isCommand = (t: string) => /^[A-Za-z]$/.test(t);
  const nextNum = () => {
    if (i >= tokens.length || isCommand(tokens[i])) return 0;
    const v = Number.parseFloat(tokens[i]);
    i += 1;
    return Number.isFinite(v) ? v * scale : 0;
  };
  const hasMoreNums = () => i < tokens.length && !isCommand(tokens[i]);

  while (i < tokens.length) {
    if (isCommand(tokens[i])) {
      cmd = tokens[i];
      i += 1;
    }

    if (cmd === 'Z' || cmd === 'z') {
      pts.push({ x: startX, y: startY });
      cx = startX;
      cy = startY;
      lastCmd = cmd;
      continue;
    }

    if (!hasMoreNums()) continue;

    switch (cmd) {
      case 'M':
      case 'm': {
        const rel = cmd === 'm';
        const x = nextNum() + (rel ? cx : 0);
        const y = nextNum() + (rel ? cy : 0);
        cx = x;
        cy = y;
        startX = x;
        startY = y;
        pts.push({ x, y });
        cmd = rel ? 'l' : 'L';
        lastCmd = cmd;
        break;
      }
      case 'L':
      case 'l': {
        const rel = cmd === 'l';
        const x = nextNum() + (rel ? cx : 0);
        const y = nextNum() + (rel ? cy : 0);
        cx = x;
        cy = y;
        pts.push({ x, y });
        lastCmd = cmd;
        break;
      }
      case 'H':
      case 'h': {
        const rel = cmd === 'h';
        cx = nextNum() + (rel ? cx : 0);
        pts.push({ x: cx, y: cy });
        lastCmd = cmd;
        break;
      }
      case 'V':
      case 'v': {
        const rel = cmd === 'v';
        cy = nextNum() + (rel ? cy : 0);
        pts.push({ x: cx, y: cy });
        lastCmd = cmd;
        break;
      }
      case 'C':
      case 'c': {
        const rel = cmd === 'c';
        const x1 = nextNum() + (rel ? cx : 0);
        const y1 = nextNum() + (rel ? cy : 0);
        const x2 = nextNum() + (rel ? cx : 0);
        const y2 = nextNum() + (rel ? cy : 0);
        const x = nextNum() + (rel ? cx : 0);
        const y = nextNum() + (rel ? cy : 0);
        const p0 = { x: cx, y: cy };
        const sampled = sampleCubicBezier(
          p0,
          { x: x1, y: y1 },
          { x: x2, y: y2 },
          { x, y },
        );
        pts.push(...sampled);
        lastCtrlX = x2;
        lastCtrlY = y2;
        cx = x;
        cy = y;
        lastCmd = cmd;
        break;
      }
      case 'S':
      case 's': {
        const rel = cmd === 's';
        const prevCubic = 'CcSs'.includes(lastCmd);
        const x1 = prevCubic ? 2 * cx - lastCtrlX : cx;
        const y1 = prevCubic ? 2 * cy - lastCtrlY : cy;
        const x2 = nextNum() + (rel ? cx : 0);
        const y2 = nextNum() + (rel ? cy : 0);
        const x = nextNum() + (rel ? cx : 0);
        const y = nextNum() + (rel ? cy : 0);
        const sampled = sampleCubicBezier(
          { x: cx, y: cy },
          { x: x1, y: y1 },
          { x: x2, y: y2 },
          { x, y },
        );
        pts.push(...sampled);
        lastCtrlX = x2;
        lastCtrlY = y2;
        cx = x;
        cy = y;
        lastCmd = cmd;
        break;
      }
      case 'Q':
      case 'q': {
        const rel = cmd === 'q';
        const x1 = nextNum() + (rel ? cx : 0);
        const y1 = nextNum() + (rel ? cy : 0);
        const x = nextNum() + (rel ? cx : 0);
        const y = nextNum() + (rel ? cy : 0);
        pts.push(...sampleQuadBezier({ x: cx, y: cy }, { x: x1, y: y1 }, { x, y }));
        lastCtrlX = x1;
        lastCtrlY = y1;
        cx = x;
        cy = y;
        lastCmd = cmd;
        break;
      }
      case 'T':
      case 't': {
        const rel = cmd === 't';
        const prevQuad = 'QqTt'.includes(lastCmd);
        const x1 = prevQuad ? 2 * cx - lastCtrlX : cx;
        const y1 = prevQuad ? 2 * cy - lastCtrlY : cy;
        const x = nextNum() + (rel ? cx : 0);
        const y = nextNum() + (rel ? cy : 0);
        pts.push(...sampleQuadBezier({ x: cx, y: cy }, { x: x1, y: y1 }, { x, y }));
        lastCtrlX = x1;
        lastCtrlY = y1;
        cx = x;
        cy = y;
        lastCmd = cmd;
        break;
      }
      default: {
        i += 1;
        break;
      }
    }
  }

  return pts;
}

/**
 * Validate whether a user-drawn finger stroke reasonably matches a target KanjiVG stroke.
 */
export function evaluateKanjiStroke(
  userPoints: StrokePoint[],
  guideSvgPath: string,
  canvasSize: number,
): StrokeEvaluation {
  const targetRaw = sampleSvgStrokePoints(guideSvgPath, canvasSize);
  if (targetRaw.length < 2) {
    return {
      matched: userPoints.length >= 1,
      score: 100,
    };
  }
  if (userPoints.length === 0) {
    return { matched: false, score: 0, reason: 'short' };
  }

  const targetLen = polylineLength(targetRaw);
  const userLen = polylineLength(userPoints);

  const startDist = dist(userPoints[0], targetRaw[0]);
  const endDist = dist(
    userPoints[userPoints.length - 1],
    targetRaw[targetRaw.length - 1],
  );

  const maxStartDist = canvasSize * 0.25;
  const maxEndDist = canvasSize * 0.27;

  // Short dot strokes (e.g.丶) allow tiny flicks
  if (targetLen < canvasSize * 0.12) {
    if (startDist > maxStartDist) {
      return { matched: false, score: 25, reason: 'start' };
    }
    if (endDist > maxEndDist) {
      return { matched: false, score: 35, reason: 'end' };
    }
    return { matched: true, score: 92 };
  }

  if (userLen < Math.max(12, targetLen * 0.35)) {
    return { matched: false, score: 20, reason: 'short' };
  }
  if (startDist > maxStartDist) {
    return { matched: false, score: 30, reason: 'start' };
  }
  if (endDist > maxEndDist) {
    return { matched: false, score: 35, reason: 'end' };
  }

  const uResampled = resamplePolyline(userPoints, RESAMPLE_COUNT);
  const tResampled = resamplePolyline(targetRaw, RESAMPLE_COUNT);

  let sumDist = 0;
  for (let i = 0; i < RESAMPLE_COUNT; i += 1) {
    sumDist += dist(uResampled[i], tResampled[i]);
  }
  const meanDist = sumDist / RESAMPLE_COUNT;
  const maxMeanDist = canvasSize * 0.2;

  if (meanDist > maxMeanDist) {
    return {
      matched: false,
      score: Math.max(10, Math.round(100 - (meanDist / canvasSize) * 180)),
      reason: 'shape',
    };
  }

  const score = Math.max(
    65,
    Math.min(100, Math.round(100 - (meanDist / maxMeanDist) * 32)),
  );
  return { matched: true, score };
}

