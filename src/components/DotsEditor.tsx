import { useEffect, useRef, useState } from 'react'

const COLS = 500
const ROWS = 500
const INITIAL_CELL_SIZE = 24

export const DotsEditor: React.FC = () => {
  const [cellSize, setCellSize] = useState(INITIAL_CELL_SIZE)

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const displayScaleRef = useRef(1)
  const debounceRef = useRef<number | null>(null)

  /*
   * 🎨 本描画（重い）
   */
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.setTransform(1, 0, 0, 1, 0, 0)

    canvas.width = COLS * cellSize
    canvas.height = ROWS * cellSize

    ctx.setTransform(cellSize, 0, 0, cellSize, 0, 0)

    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, COLS, ROWS)

    ctx.strokeStyle = '#a6a6a6'
    ctx.lineWidth = 1 / cellSize

    ctx.beginPath()

    for (let x = 0; x <= COLS; x++) {
      ctx.moveTo(x + 0.5, 0)
      ctx.lineTo(x + 0.5, ROWS)
    }

    for (let y = 0; y <= ROWS; y++) {
      ctx.moveTo(0, y + 0.5)
      ctx.lineTo(COLS, y + 0.5)
    }

    ctx.stroke()

    // 🔥 CSSズームをリセット（state使わない）
    displayScaleRef.current = 1
    canvas.style.transform = `scale(1)`
  }, [cellSize])

  /*
   * 🟢 ズーム処理（軽量）
   */
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const handleWheel = (e: WheelEvent) => {
      if (!e.ctrlKey) return
      e.preventDefault()

      const zoomIntensity = 0.001
      const delta = -e.deltaY
      const scaleDelta = (1 + delta * zoomIntensity) * 1.05

      // ① CSSズームだけ即時反映（React state使わない）
      displayScaleRef.current *= scaleDelta
      canvas.style.transform = `scale(${displayScaleRef.current})`
      canvas.style.transformOrigin = 'top left'

      // ② デバウンスして本描画
      if (debounceRef.current) {
        clearTimeout(debounceRef.current)
      }

      debounceRef.current = window.setTimeout(() => {
        setCellSize((prev) => {
          const next = prev * displayScaleRef.current
          return Math.min(Math.max(next, 2), 80)
        })
      }, 300)
    }

    canvas.addEventListener('wheel', handleWheel, { passive: false })
    return () => {
      canvas.removeEventListener('wheel', handleWheel)
    }
  }, [])

  return (
    <div
      style={{
        overflow: 'auto',
        width: '100vw',
        height: '100vh',
      }}
    >
      <canvas ref={canvasRef} />
    </div>
  )
}
