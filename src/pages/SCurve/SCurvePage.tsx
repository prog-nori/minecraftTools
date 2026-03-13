import { useState } from 'react'
import { Heading } from '../../components/Heading'
import { SideNav } from '../../components/SideNav'
import { Layout } from '../../components/templates/Layout'
import { TextField } from '../../components/TextField'
import { generateCurveCells } from '../../libs/hermiteGridPoints'
import { Tooltip } from '../../components/Tooltip'

interface Cell {
  x: number
  y: number
}

interface Size {
  width: number
  height: number
}

const CELL_SIZE = 16

function getBounds(cells: Cell[]) {
  if (cells.length === 0) {
    throw new Error('cells is empty')
  }

  return cells.reduce(
    (acc, { x, y }) => ({
      minX: Math.min(acc.minX, x),
      minY: Math.min(acc.minY, y),
      maxX: Math.max(acc.maxX, x),
      maxY: Math.max(acc.maxY, y),
    }),
    {
      minX: cells[0].x,
      minY: cells[0].y,
      maxX: cells[0].x,
      maxY: cells[0].y,
    },
  )
}

export const SCurvePage = () => {
  // const [x1, setX1] = useState<string>('0')
  // const [y1, setY1] = useState<string>('0')
  // const [x2, setX2] = useState<string>('0')
  // const [y2, setY2] = useState<string>('0')
  // const [k, setK] = useState<string>('0.35')

  // debug
  const [x1, setX1] = useState<string>('9')
  const [y1, setY1] = useState<string>('107')
  const [x2, setX2] = useState<string>('54')
  const [y2, setY2] = useState<string>('17')
  const [k, setK] = useState<string>('0.35')
  const [cells, setCells] = useState<Cell[]>([])
  const [hoveringCells, setHoveringCells] = useState<Cell>()
  const [size, setSize] = useState<Size>({ width: 0, height: 0 })

  const handleDrawCurve = () => {
    // TODO: x1 ~ kを数値に変換（少数や負値への対応もやる）
    // TODO: 変換し、動作確認
    const numbers = {
      x1: Number(x1),
      y1: Number(y1),
      x2: Number(x2),
      y2: Number(y2),
      k: Number(k),
    }
    const generatedCells = generateCurveCells(
      numbers.x1,
      numbers.y1,
      numbers.x2,
      numbers.y2,
      numbers.k,
    )
    const { minX, minY, maxX, maxY } = getBounds(generatedCells)
    // TODO: minX~maxYまでのサイズにセルを調整する
    setCells(
      generatedCells.map((cell: Cell) => {
        return { x: cell.x - minX, y: cell.y - minY } as Cell
      }),
    )
    const BUFFER = 64
    setSize({
      width: (maxX - minX + 1) * CELL_SIZE + BUFFER,
      height: (maxY - minY + 1) * CELL_SIZE + BUFFER,
    })
  }

  return (
    <Layout>
      <Layout.SideBar>
        <SideNav />
      </Layout.SideBar>

      <Layout.Main>
        <div className="flex flex-col gap-4 h-full">
          <Heading
            title="S字カーブ"
            description="始点・終点・曲率・ステップ数からドットでS字カーブを生成します。"
          />

          <div className="dots-canvas flex-1 min-h-0 bg-white p-6 rounded-3xl border border-slate-200 overflow-scroll">
            <div className="flex items-center justify-center min-w-full min-h-full">
              <div
                className="relative"
                style={{ width: size.width, height: size.height }}
              >
                {cells.map(({ x, y }) => (
                  <div
                    key={`cell-${x}-${y}`}
                    className="absolute bg-slate-700 rounded-xs hover:bg-red-500 cursor-pointer"
                    style={{
                      top: y * CELL_SIZE,
                      left: x * CELL_SIZE,
                      width: CELL_SIZE,
                      height: CELL_SIZE,
                    }}
                    onMouseOver={() => setHoveringCells({ x, y } as Cell)}
                    onMouseOut={() => setHoveringCells({} as Cell)}
                  />
                ))}
                {hoveringCells?.x !== undefined &&
                  hoveringCells?.y !== undefined && (
                    <Tooltip
                      className="absolute"
                      text={`x: ${hoveringCells?.x !== undefined ? hoveringCells.x : ''}, y: ${hoveringCells?.y !== undefined ? hoveringCells.y : ''}`}
                      style={{
                        top:
                          (hoveringCells?.y ?? 0) * CELL_SIZE - CELL_SIZE / 2,
                        left:
                          ((hoveringCells?.x ?? 0) + 1) * CELL_SIZE +
                          CELL_SIZE / 2,
                      }}
                    />
                  )}
              </div>
            </div>
          </div>
        </div>
      </Layout.Main>

      <Layout.Inspector>
        <div className="flex flex-col gap-8 px-6">
          <div className="flex flex-col gap-4">
            <Heading size="small" title="始点" />
            <TextField
              name="x1"
              label="X座標"
              value={x1}
              type="number"
              onChange={(v: string) => setX1(v)}
            />
            <TextField
              name="y1"
              label="Y座標"
              value={y1}
              type="number"
              onChange={(v: string) => setY1(v)}
            />
          </div>
          <div className="flex flex-col gap-4">
            <Heading size="small" title="終点" />
            <TextField
              name="x2"
              label="X座標"
              value={x2}
              type="number"
              onChange={(v: string) => setX2(v)}
            />
            <TextField
              name="y2"
              label="Y座標"
              value={y2}
              type="number"
              onChange={(v: string) => setY2(v)}
            />
          </div>
          <div className="flex flex-col gap-4">
            <Heading size="small" title="曲率" />
            <TextField
              name="k"
              label="曲率"
              value={k}
              type="number"
              onChange={(v: string) => setK(v)}
            />
          </div>
          {/* <div>
            <Heading size="small" title="ステップ数" />
            ステップ数の設定を書く
          </div> */}
          <div>
            <button
              className="w-full p-3 bg-slate-700 rounded-xl text-white hover:bg-slate-600 cursor-pointer active:bg-slate-800"
              onClick={handleDrawCurve}
            >
              計算
            </button>
          </div>
        </div>
      </Layout.Inspector>
    </Layout>
  )
}
