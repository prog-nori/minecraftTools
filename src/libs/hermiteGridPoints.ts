type Point = { x: number; y: number }
type Cell = { x: number; y: number }

const hermitePoints = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  k: number = 0.4,
  steps: number = 200,
): Point[] => {
  const dist = Math.hypot(x2 - x1, y2 - y1)
  const tlen = dist * k

  // 縦方向の接線
  const dx1 = 0
  const dy1 = -tlen
  const dx2 = 0
  const dy2 = -tlen

  const points: Point[] = []

  for (let i = 0; i <= steps; i++) {
    const t = i / steps

    const h00 = 2 * t ** 3 - 3 * t ** 2 + 1
    const h10 = t ** 3 - 2 * t ** 2 + t
    const h01 = -2 * t ** 3 + 3 * t ** 2
    const h11 = t ** 3 - t ** 2

    const x = h00 * x1 + h10 * dx1 + h01 * x2 + h11 * dx2
    const y = h00 * y1 + h10 * dy1 + h01 * y2 + h11 * dy2

    points.push({ x, y })
  }

  return points
}

const gridPoints = (points: Point[]): Cell[] => {
  const set = new Set<string>()

  for (const { x, y } of points) {
    const rx = Math.round(x)
    const ry = Math.round(y)
    set.add(`${rx},${ry}`)
  }

  const cells: Cell[] = Array.from(set).map((s) => {
    const [x, y] = s.split(',').map(Number)
    return { x, y }
  })

  return cells.sort((a, b) => {
    if (a.x !== b.x) return a.x - b.x
    return b.y - a.y
  })
}

/**
 * Hermite 曲線を計算し、セル座標群を返す
 * @param x1 始点のx座標
 * @param y1 始点のy座標
 * @param x2 終点のx座標
 * @param y2 終点のy座標
 * @param k 曲率
 * @returns 曲線の座標{x, y}群
 */
export const generateCurveCells = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  k = 0.35,
): Cell[] => {
  const curve = hermitePoints(x1, y1, x2, y2, k)
  return gridPoints(curve)
}
