/// <reference types="jest" />
import {
  buildAdaptiveGameBatch,
  computeGameRetrievability,
  recordQuestionOutcome,
  type GameAiTelemetryMap,
} from '@/src/lib/game-adaptive-ai';
import {
  evaluateKanjiStroke,
  sampleSvgStrokePoints,
} from '@/src/lib/kanji-stroke-matcher';

describe('Mobile Adaptive Game AI (FSRS-Lite) & Kanji DTW Stroke Matcher', () => {
  it('computes FSRS-Lite continuous stability and decay in game-adaptive-ai', () => {
    const t0 = 1_700_000_000_000;
    let map: GameAiTelemetryMap = {};
    map = recordQuestionOutcome(map, 'q1', true, 1800, t0);
    const s1 = map.q1.stabilityHours ?? 0;
    expect(s1).toBeGreaterThan(4);

    // Second fast answer multiplies stability significantly
    map = recordQuestionOutcome(map, 'q1', true, 1500, t0 + 3600_000);
    expect(map.q1.stabilityHours ?? 0).toBeGreaterThan(s1);
    expect(map.q1.mastered).toBe(true);

    // Missing a question drops stability & raises difficulty
    map = recordQuestionOutcome(map, 'q2', false, 6500, t0);
    expect(map.q2.mastered).toBe(false);
    expect(map.q2.difficulty).toBeGreaterThan(5);
    expect(map.q2.stabilityHours ?? 99).toBeLessThan(3);

    // Fresh item has ~1.0 retrievability immediately, decaying over days
    expect(computeGameRetrievability(map.q1, t0 + 3600_000)).toBeCloseTo(
      1,
      2,
    );
    expect(
      computeGameRetrievability(map.q2, t0 + 48 * 3600_000),
    ).toBeLessThan(0.2);

    const pool = [
      { id: 'q1', difficulty: 'easy' as const },
      { id: 'q2', difficulty: 'easy' as const },
      { id: 'q3', difficulty: 'easy' as const },
    ];
    const batch = buildAdaptiveGameBatch({
      pool,
      telemetry: map,
      isPro: true,
      difficulty: 'easy',
      playMode: 'random',
    });
    expect(batch.batch.map((i) => i.id)).toContain('q2');
  });

  it('handles non-uniform drawing speeds via DTW while rejecting reversed strokes', () => {
    const curveSvg =
      'M15,20c20,0,45,0,75,0';
    const targetPts = sampleSvgStrokePoints(curveSvg, 276);
    // Simulate finger drawing fast at the start and slowing sharply near the end
    const skewedSpeedStroke = [
      targetPts[0],
      targetPts[Math.floor(targetPts.length * 0.5)],
      targetPts[Math.floor(targetPts.length * 0.7)],
      targetPts[Math.floor(targetPts.length * 0.85)],
      targetPts[targetPts.length - 1],
    ];
    expect(evaluateKanjiStroke(skewedSpeedStroke, curveSvg, 276).matched).toBe(
      true,
    );

    const reversed = [...targetPts].reverse();
    expect(evaluateKanjiStroke(reversed, curveSvg, 276).matched).toBe(false);
  });

  it('guarantees FSRS-Lite retrievability decays monotonically across 0h..720h within [0, 1] & rejects reversed diagonal stroke', () => {
    const t0 = 1_700_000_000_000;
    let map: GameAiTelemetryMap = {};
    map = recordQuestionOutcome(map, 'decay-1', false, 5000, t0);
    expect(map['decay-1'].stabilityHours ?? 99).toBeLessThan(3);

    const hours = [0, 1, 6, 24, 72, 168, 720];
    const retrievabilities = hours.map((h) =>
      computeGameRetrievability(map['decay-1'], t0 + h * 3_600_000),
    );
    for (let i = 0; i < retrievabilities.length; i += 1) {
      expect(retrievabilities[i]).toBeGreaterThanOrEqual(0);
      expect(retrievabilities[i]).toBeLessThanOrEqual(1);
      if (i > 0) {
        expect(retrievabilities[i]).toBeLessThanOrEqual(retrievabilities[i - 1]);
      }
    }

    const diagSvg = 'M20,20L80,80';
    const pts = sampleSvgStrokePoints(diagSvg, 276);
    const reversedDiag = [...pts].reverse();
    const res = evaluateKanjiStroke(reversedDiag, diagSvg, 276);
    expect(res.matched).toBe(false);
  });
});

