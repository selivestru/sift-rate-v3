export const getSnapPoints = (starts: number[], maxScroll: number) => {
  const points = [0]
  if (starts.length < 2 || maxScroll <= 1) return points

  for (let i = 1; i < starts.length; i++) {
    const offset = starts[i] - starts[0]
    if (offset >= maxScroll - 1) break
    points.push(offset)
  }
  points.push(maxScroll)
  return points
}

export const nearestSnapIndex = (points: number[], left: number) =>
  points.reduce(
    (best, point, index) => (Math.abs(point - left) < Math.abs(points[best] - left) ? index : best),
    0,
  )
