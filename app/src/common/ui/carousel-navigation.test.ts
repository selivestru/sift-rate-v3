import { describe, expect, it } from 'vitest'

import { getSnapPoints, nearestSnapIndex } from './carousel-navigation'

describe('getSnapPoints', () => {
  it('has no navigation for empty, single or fully visible rows', () => {
    expect(getSnapPoints([], 0)).toEqual([0])
    expect(getSnapPoints([80], 0)).toEqual([0])
    expect(getSnapPoints([80, 180, 280], 0)).toEqual([0])
  })

  it('measures each step relative to the first card even after scrolling', () => {
    expect(getSnapPoints([-180, -60, 85, 220, 360], 400)).toEqual([0, 120, 265, 400])
  })

  it('ends at the scroll limit when the viewport shows part of a card', () => {
    expect(getSnapPoints([15, 162.4, 309.8, 457.2], 239)).toEqual([0, 147.4, 239])
  })

  it('does not add an extra step for subpixel rounding at the end', () => {
    expect(getSnapPoints([0, 128.4, 256.8, 385.2], 257)).toEqual([0, 128.4, 257])
  })
})

describe('nearestSnapIndex', () => {
  it('snaps a drag to the nearest card including a shortened final step', () => {
    const points = [0, 150, 240]
    expect(nearestSnapIndex(points, 60)).toBe(0)
    expect(nearestSnapIndex(points, 190)).toBe(1)
    expect(nearestSnapIndex(points, 200)).toBe(2)
  })

  it('stays within the row during overscroll', () => {
    expect(nearestSnapIndex([0, 150, 240], -12)).toBe(0)
    expect(nearestSnapIndex([0, 150, 240], 255)).toBe(2)
  })
})
