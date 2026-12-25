/// <reference types="jest" />
import {
  evaluateKanjiStroke,
  sampleSvgStrokePoints,
} from '@/src/lib/kanji-stroke-matcher';

const CANVAS = 276;

describe('kanji-stroke-matcher', () => {
  it('samples KanjiVG strokes into pixel coordinates', () => {
    const ichiSvg =
      'M11,54.25c3.19,0.62,6.25,0.75,9.73,0.5c20.64-1.5,50.39-5.12,68.58-5.24c3.6-0.02,5.77,0.24,7.57,0.49';
    const pts = sampleSvgStrokePoints(ichiSvg, CANVAS);
    expect(pts.length).toBeGreaterThan(10);
    expect(pts[0].x).toBeCloseTo((11 * CANVAS) / 109, 1);
    expect(pts[pts.length - 1].x).toBeGreaterThan(CANVAS * 0.8);
  });

  it('accepts natural finger stroke along 一 (even starting slightly past dot)', () => {
    const ichiSvg =
      'M11,54.25c3.19,0.62,6.25,0.75,9.73,0.5c20.64-1.5,50.39-5.12,68.58-5.24c3.6-0.02,5.77,0.24,7.57,0.49';
    const userStroke = [
      { x: 46, y: 140 },
      { x: 100, y: 136 },
      { x: 175, y: 134 },
      { x: 244, y: 133 },
    ];
    const res = evaluateKanjiStroke(userStroke, ichiSvg, CANVAS);
    expect(res.matched).toBe(true);
    expect(res.score).toBeGreaterThanOrEqual(70);
  });

  it('rejects reverse direction or wrong vertical stroke on 一', () => {
    const ichiSvg =
      'M11,54.25c3.19,0.62,6.25,0.75,9.73,0.5c20.64-1.5,50.39-5.12,68.58-5.24c3.6-0.02,5.77,0.24,7.57,0.49';
    const backwards = [
      { x: 244, y: 133 },
      { x: 140, y: 136 },
      { x: 32, y: 138 },
    ];
    const vertical = [
      { x: 138, y: 30 },
      { x: 138, y: 140 },
      { x: 138, y: 240 },
    ];
    expect(evaluateKanjiStroke(backwards, ichiSvg, CANVAS).matched).toBe(false);
    expect(evaluateKanjiStroke(vertical, ichiSvg, CANVAS).matched).toBe(false);
  });

  it('validates multi-stroke Kanji 九 strokes cleanly', () => {
    const kyuStrokes = [
      'M41.88,14.38c1,1.38,1.5,3.25,1.5,5.12c0,40.13-9.12,57.5-28.5,68.75',
      'M13.5,45.75c2.88,0.85,5.78,0.05,8.58-0.66c8.47-2.14,39.88-9.79,40.92-9.84c2.5-0.12,4.75,0.5,4.25,4.75c-0.5,4.25-5.5,20.75-7,32.5c-2.23,17.46,2,19.37,18.21,19.37c13.79,0,19.01-1.07,19.27-10.12',
    ];
    const s1 = sampleSvgStrokePoints(kyuStrokes[0], CANVAS).map((p) => ({
      x: p.x + 5,
      y: p.y + 4,
    }));
    const s2 = sampleSvgStrokePoints(kyuStrokes[1], CANVAS).map((p) => ({
      x: p.x - 4,
      y: p.y + 5,
    }));
    expect(evaluateKanjiStroke(s1, kyuStrokes[0], CANVAS).matched).toBe(true);
    expect(evaluateKanjiStroke(s2, kyuStrokes[1], CANVAS).matched).toBe(true);
  });
});

