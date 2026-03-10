import { useState } from 'react'
import { Heading } from '../../components/Heading'
import { SideNav } from '../../components/SideNav'
import { Layout } from '../../components/templates/Layout'
import { TextField } from '../../components/TextField'

export const SCurvePage = () => {
  const [x1, setX1] = useState<number>(0)
  const [y1, setY1] = useState<number>(0)
  const [x2, setX2] = useState<number>(0)
  const [y2, setY2] = useState<number>(0)

  const toNumberOrZero = (v: string): number => {
    if (/\d+/.exec(v) !== null) {
      const matchedString = v?.[0]
      if (!Number.isNaN(matchedString)) {
        Number(matchedString)
      }
    }
    return 0
  }
  return (
    <Layout>
      <Layout.SideBar>
        <SideNav />
      </Layout.SideBar>

      <Layout.Main>
        <div className="p-0">
          <Heading
            title="S字カーブ"
            description="始点・終点・曲率・ステップ数からドットでS字カーブを生成します。"
          />
        </div>
        {/* <h1 className="text-slate-900 text-8xl">S Curve</h1> */}
      </Layout.Main>

      <Layout.Inspector>
        <div className="flex flex-col gap-8 px-6">
          <div className="flex flex-col gap-4">
            <Heading size="small" title="始点" />
            <TextField
              name="x1"
              label="X"
              value={x1}
              onChange={(v: string) => setX1(toNumberOrZero(v))}
            />
            <TextField
              name="y1"
              label="Y"
              value={y1}
              onChange={(v: string) => setY1(toNumberOrZero(v))}
            />
          </div>
          <div>
            <Heading size="small" title="終点" />
            <TextField
              name="x2"
              label="X"
              value={x2}
              onChange={(v: string) => setX2(toNumberOrZero(v))}
            />
            <TextField
              name="y2"
              label="Y"
              value={y2}
              onChange={(v: string) => setY2(toNumberOrZero(v))}
            />
          </div>
          <div>
            <Heading size="small" title="曲率" />
            曲率の設定を書く
          </div>
          {/* <div>
            <Heading size="small" title="ステップ数" />
            ステップ数の設定を書く
          </div> */}
          <div>
            <button>計算</button>
          </div>
        </div>
      </Layout.Inspector>
    </Layout>
  )
}
