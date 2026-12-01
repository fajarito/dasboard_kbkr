import { useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { previewNav } from './previewData'
import { PreviewBanner, TopBar } from './ui'

type PreviewShellProps = {
  children: ReactNode
  /** Dashboard Nasional uses top pill nav instead of sidebar (Figma frame). */
  variant?: 'sidebar' | 'topnav'
}

export function PreviewShell({
  children,
  variant = 'sidebar',
}: PreviewShellProps) {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  if (variant === 'topnav') {
    return (
      <div className="min-h-svh bg-iq-bg text-iq-navy">
        <PreviewBanner />
        <TopBar />
        <div className="border-b border-iq-line bg-white px-4 py-3 sm:px-6">
          <div className="mx-auto flex max-w-[1280px] flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <nav className="flex flex-wrap gap-1.5">
              {previewNav.map((item) => {
                const active =
                  item.to === '/preview'
                    ? location.pathname === '/preview'
                    : location.pathname.startsWith(item.to)
                return (
                  <Link
                    key={item.id}
                    to={item.to}
                    className={`rounded-full px-3.5 py-2 text-[12px] font-semibold transition ${
                      active
                        ? 'bg-iq-navy text-white'
                        : 'bg-iq-muted-bg text-slate-600 hover:bg-iq-blue-soft hover:text-iq-navy'
                    }`}
                  >
                    {item.label}
                  </Link>
                )
              })}
            </nav>
            <p className="text-[11px] text-slate-400">
              38 prov · 514 kabupaten/kota · Modelling · Prototipe
            </p>
          </div>
        </div>
        <main className="px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[1280px] space-y-5">{children}</div>
        </main>
      </div>
    )
  }

  return (
    <div className="flex min-h-svh bg-iq-bg text-iq-navy">
      <div
        className={`fixed inset-0 z-40 bg-iq-navy/40 transition-opacity lg:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={() => setOpen(false)}
      />

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[220px] flex-col bg-iq-navy text-white transition-transform lg:static lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="px-5 pt-6 pb-5">
          <p className="text-[12px] font-extrabold tracking-[0.16em]">
            KBKR INTELLIGENCE
          </p>
          <p className="mt-1 text-[11px] text-slate-300">
            KEMENDUKBANGGA / BKKBN
          </p>
        </div>

        <p className="px-5 pb-2 text-[10px] font-semibold tracking-[0.16em] text-slate-400">
          RUANG KERJA
        </p>
        <nav className="flex-1 space-y-1 px-3">
          {previewNav.map((item) => {
            const active =
              item.to === '/preview'
                ? location.pathname === '/preview'
                : location.pathname.startsWith(item.to)
            return (
              <Link
                key={item.id}
                to={item.to}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-[12px] font-semibold transition ${
                  active
                    ? 'bg-[#1d4f86] text-white shadow-sm'
                    : 'text-slate-200 hover:bg-white/5'
                }`}
              >
                <span className="text-[10px] text-slate-400">{item.id}</span>
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="space-y-3 px-4 pb-5">
          <button
            type="button"
            className="w-full rounded-xl px-3 py-2 text-left text-[11px] text-slate-400 hover:bg-white/5"
          >
            ‹ Ciutkan navigasi
          </button>
          <div className="rounded-xl bg-iq-navy-deep px-3.5 py-3">
            <p className="text-[10px] font-semibold tracking-[0.12em] text-slate-400">
              LINGKUP NASIONAL
            </p>
            <p className="mt-1 text-[12px] font-semibold">
              38 provinsi · 514 kabupaten/kota
            </p>
          </div>
          <p className="px-1 text-[10px] text-slate-500">
            Referensi PK25 · Prototipe
          </p>
          <Link
            to="/"
            className="block px-1 text-[11px] font-semibold text-slate-400 hover:text-white"
          >
            ← App produksi
          </Link>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <PreviewBanner />
        <div className="sticky top-0 z-30 flex items-center gap-3 border-b border-iq-line bg-white px-4 py-2.5 lg:hidden">
          <button
            type="button"
            className="rounded-lg border border-iq-line px-2.5 py-1.5 text-[12px] font-semibold"
            onClick={() => setOpen(true)}
          >
            Menu
          </button>
          <p className="text-[12px] font-bold">KBKR Intelligence</p>
        </div>
        <div className="hidden lg:block">
          <TopBar compact />
        </div>
        <main className="flex-1 px-4 py-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[1200px] space-y-5">{children}</div>
        </main>
      </div>
    </div>
  )
}
