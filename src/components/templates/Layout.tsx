import type { JSX } from 'react'

type Slot = (props: React.PropsWithChildren) => JSX.Element

type LayoutProps = Slot & {
  SideBar: Slot
  Main: Slot
  Inspector: Slot
}

export const Layout: LayoutProps = ({ children }) => {
  return (
    <div className="grid h-screen p-6 bg-slate-50 grid-cols-[320px_1fr_320px]">
      {children}
    </div>
  )
}

Layout.SideBar = ({ children }) => {
  return (
    <aside className="bg-slate-100 rounded-3xl border border-slate-200 py-6">
      {children}
    </aside>
  )
}

Layout.Main = ({ children }) => {
  return (
    <main className="flex flex-col min-h-0 min-w-0 bg-slate-50 px-6">
      {children}
    </main>
  )
}

Layout.Inspector = ({ children }) => {
  return (
    <aside className="bg-slate-100 rounded-3xl border border-slate-200 py-6">
      {children}
    </aside>
  )
}
