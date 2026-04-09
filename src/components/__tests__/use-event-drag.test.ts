import { expect, test, describe } from 'vitest';

/**
 * A mathematical helper representing the RTL computations
 * within use-event-drag.ts and use-all-day-resize.ts.
 */
function calculateColumnIndex(
  clientX: number,
  containerRightEdge: number,
  colWidth: number,
  isRtl: boolean,
  containerLeftEdge: number = 0,
) {
  const cursorInGrid = isRtl
    ? containerRightEdge - clientX
    : clientX - containerLeftEdge;
    
  return Math.floor(cursorInGrid / colWidth);
}

describe('RTL Math Calculations for Drag & Drop', () => {
  test('Calculates the correct column index in LTR mode', () => {
    // Left edge = 0
    // colWidth = 100 
    // click at X=150 should be column index 1
    const index = calculateColumnIndex(150, 700, 100, false, 0);
    expect(index).toBe(1);
    
    // click at X=50 should be column index 0
    const index2 = calculateColumnIndex(50, 700, 100, false, 0);
    expect(index2).toBe(0);
  });

  test('Calculates the correct column index in RTL mode (inverted)', () => {
    // Right edge = 700
    // colWidth = 100
    // click at X=650 (50px from right) -> should be column index 0
    const index0 = calculateColumnIndex(650, 700, 100, true);
    expect(index0).toBe(0);

    // click at X=550 (150px from right) -> should be column index 1
    const index1 = calculateColumnIndex(550, 700, 100, true);
    expect(index1).toBe(1);

    // click at X=50 (650px from right) -> should be column index 6
    const index6 = calculateColumnIndex(50, 700, 100, true);
    expect(index6).toBe(6);
  });
});
