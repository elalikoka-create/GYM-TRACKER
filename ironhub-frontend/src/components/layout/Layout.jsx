import Sidebar from './Sidebar'

export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen bg-slate-50/60 text-slate-800 antialiased font-sans">
      <Sidebar />
      <main className="flex-1 ml-56 p-8 overflow-y-auto min-h-screen">
        {children}
      </main>
    </div>
  )
}