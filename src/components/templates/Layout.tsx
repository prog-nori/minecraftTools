import type { JSX } from 'react'

type Slot = (props: React.PropsWithChildren) => JSX.Element

type LayoutProps = Slot & {
  SideBar: Slot
  Main: Slot
  Inspector: Slot
}

export const Layout: LayoutProps = ({ children }) => {
  return (
    <div className="grid h-screen grid-cols-[320px_1fr_320px]">{children}</div>
  )
}

Layout.SideBar = ({ children }) => {
  return <aside className="bg-slate-100 py-8">{children}</aside>
}

Layout.Main = ({ children }) => {
  return <main className="bg-slate-50 p-8">{children}</main>
}

Layout.Inspector = ({ children }) => {
  return <aside className="bg-slate-100 py-8">{children}</aside>
}
