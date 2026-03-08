import { Heading } from '../../components/Heading'
import { SideNav } from '../../components/SideNav'
import { Layout } from '../../components/templates/Layout'

export const SCurvePage = () => {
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
        <div className="flex flex-col gap-8 px-5">
          <div>
            <Heading size="small" title="始点" />
            始点の設定を書く
          </div>
          <div>
            <Heading size="small" title="終点" />
            終点の設定を書く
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
