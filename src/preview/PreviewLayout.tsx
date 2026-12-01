import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { PreviewSidebar } from './PreviewSidebar'

type PreviewLayoutProps = {
  mobileTitle: string
  children: ReactNode
}

export function PreviewLayout({ mobileTitle, children }: PreviewLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-svh bg-[linear-gradient(180deg,#eef2f8_0%,#f5f7fb_42%,#f8fafc_100%)]">
      <PreviewSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="border-b border-amber-200/80 bg-[#fff8eb] px-4 py-2.5 text-[12px] text-[#8a5a12] sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2">
            <p className="font-semibold">
              Design preview · Figma file requires login — layout approximated
              from prior exports + design review
            </p>
            <Link
              to="/"
              className="rounded-lg border border-amber-300/80 bg-white px-2.5 py-1 text-[11px] font-semibold text-navy-900 transition hover:bg-amber-50"
            >
              ← Current app
            </Link>
          </div>
        </div>

        <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-slate-200/80 bg-white/80 px-4 py-3 backdrop-blur lg:hidden">
          <button
            type="button"
            className="rounded-xl border border-slate-200 bg-white p-2 text-navy-900 shadow-sm"
            onClick={() => setSidebarOpen(true)}
            aria-label="Buka menu"
          >
            <MenuIcon />
          </button>
          <div>
            <p className="text-[13px] font-bold text-navy-950">
              Kemendukbangga
            </p>
            <p className="text-[11px] text-slate-500">{mobileTitle}</p>
          </div>
        </header>

        <main className="flex-1 px-4 py-5 sm:px-6 lg:px-8 lg:py-7">
          <div className="mx-auto max-w-[1280px] space-y-5">{children}</div>
        </main>
      </div>
    </div>
  )
}

function MenuIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}
