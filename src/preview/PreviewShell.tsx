import { useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { parseWilayahLabel } from '../data/estimasi2026'
import {
  eksplorasiPath,
  eksplorasiProvinsiPath,
  homePath,
  klasikPath,
  profilKabupatenPath,
  profilProvinsiPath,
} from './paths'
import { previewNav, readStoredWilayahLabel } from './previewData'

type PreviewShellProps = {
  children: ReactNode
  /** Dashboard Nasional uses single-row top pill nav; other workspaces use left navy sidebar. */
  variant?: 'sidebar' | 'topnav'
}

export function PreviewShell({
  children,
  variant = 'sidebar',
}: PreviewShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()
  const storedWilayah = parseWilayahLabel(readStoredWilayahLabel())
  const navItems = previewNav.map((item) => {
    if (item.id === '02') {
      return {
        ...item,
        to:
          storedWilayah.level === 'nasional'
            ? eksplorasiPath
            : eksplorasiProvinsiPath(storedWilayah.province.slug),
      }
    }
    if (item.id === '04') {
      if (storedWilayah.level === 'kabupaten') {
        return {
          ...item,
          to: profilKabupatenPath(
            storedWilayah.province.slug,
            storedWilayah.kabupaten.slug,
          ),
        }
      }
      if (storedWilayah.level === 'provinsi') {
        return { ...item, to: profilProvinsiPath(storedWilayah.province.slug) }
      }
      return { ...item, to: profilProvinsiPath('jawa-barat') }
    }
    return item
  })

  const isActive = (to: string) =>
    to === homePath
      ? location.pathname === homePath
      : location.pathname.startsWith(to.split('/')[1] ? `/${to.split('/')[1]}` : to)

  if (variant === 'topnav') {
    return (
      <div className="min-h-svh bg-iq-bg text-iq-navy">
        <header className="sticky top-0 z-30 border-b border-iq-line bg-white">
          <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-x-6 gap-y-2.5 px-5 py-3 lg:px-7">
            <div className="min-w-0">
              <p className="text-[13.5px] leading-tight font-extrabold tracking-tight text-iq-navy">
                KBKR Intelligence Dashboard
              </p>
              <p className="mt-0.5 text-[10.5px] text-slate-400">
                Kementerian Kependudukan dan Pembangunan Keluarga / BKKBN
              </p>
            </div>

            <nav
              className="flex flex-wrap items-center gap-1"
              aria-label="Navigasi utama"
            >
              {navItems.map((item) => {
                const active = isActive(item.to)
                return (
                  <Link
                    key={item.id}
                    to={item.to}
                    className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition ${
                      active
                        ? 'bg-iq-navy text-white shadow-xs'
                        : 'text-slate-600 hover:bg-iq-bg hover:text-iq-navy'
                    }`}
                  >
                    {item.label}
                  </Link>
                )
              })}
            </nav>

            <div className="hidden items-center gap-3 xl:flex">
              <div className="text-right text-[10.5px] leading-tight">
                <p className="font-semibold text-slate-600">
                  38 prov, 514 kabupaten/kota
                </p>
                <p className="mt-0.5 text-slate-400">Estimasi 2026</p>
              </div>
              <Link
                to={klasikPath}
                title="Buka dashboard klasik"
                className="rounded-full border border-iq-line bg-iq-bg px-2.5 py-1 text-[10.5px] font-semibold text-slate-600 transition hover:border-iq-blue/40 hover:text-iq-navy"
              >
                Klasik
              </Link>
            </div>
          </div>
        </header>

        <main className="px-5 py-6 lg:px-7 lg:py-7">
          <div className="mx-auto max-w-[1320px] space-y-6">{children}</div>
        </main>
      </div>
    )
  }

  return (
    <div className="flex min-h-svh bg-iq-bg text-iq-navy">
      <div
        className={`fixed inset-0 z-40 bg-iq-navy/45 transition-opacity lg:hidden ${
          mobileOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={() => setMobileOpen(false)}
      />

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col bg-iq-navy text-white transition-all duration-200 lg:static lg:translate-x-0 ${
          collapsed ? 'w-[72px]' : 'w-[220px]'
        } ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="px-4 pt-5 pb-5">
          {collapsed ? (
            <p className="text-center text-[11px] font-extrabold tracking-[0.12em]">
              KBKR
            </p>
          ) : (
            <>
              <p className="text-[11.5px] font-extrabold tracking-[0.14em] text-white">
                KBKR INTELLIGENCE
              </p>
              <p className="mt-0.5 text-[9.5px] font-medium tracking-[0.06em] text-slate-300/80">
                KEMENDUKBANGGA / BKKBN
              </p>
            </>
          )}
        </div>

        {!collapsed ? (
          <p className="px-4 pb-2 text-[9.5px] font-bold tracking-[0.16em] text-slate-400/80">
            RUANG KERJA
          </p>
        ) : null}

        <nav className="flex-1 space-y-1 px-2.5">
          {navItems.map((item) => {
            const active = isActive(item.to)
            return (
              <Link
                key={item.id}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                title={item.label}
                className={`relative flex items-center gap-2.5 rounded-[8px] px-3 py-2.5 text-[12px] font-semibold transition ${
                  active
                    ? 'bg-iq-navy-active text-white'
                    : 'text-slate-200/85 hover:bg-white/6 hover:text-white'
                }`}
              >
                {active ? (
                  <span className="absolute top-1.5 bottom-1.5 left-0 w-[3px] rounded-r bg-[#5da9e9]" />
                ) : null}
                <span className="text-[10px] font-bold text-slate-400">
                  {item.id}
                </span>
                {!collapsed ? (
                  <span className="truncate">{item.label}</span>
                ) : null}
              </Link>
            )
          })}
        </nav>

        <div className="space-y-2.5 px-3 pb-4">
          <button
            type="button"
            onClick={() => setCollapsed((v) => !v)}
            className="hidden w-full items-center gap-2 rounded-[8px] px-2.5 py-2 text-left text-[11px] text-slate-300/80 transition hover:bg-white/6 hover:text-white lg:flex"
          >
            <span>{collapsed ? '›' : '‹'}</span>
            {!collapsed ? <span>Ciutkan navigasi</span> : null}
          </button>

          {!collapsed ? (
            <>
              <div className="rounded-[8px] bg-iq-navy-deep px-3 py-2.5">
                <p className="text-[9px] font-bold tracking-[0.14em] text-slate-400">
                  LINGKUP NASIONAL
                </p>
                <p className="mt-1 text-[11.5px] font-semibold text-white">
                  38 provinsi
                </p>
                <p className="text-[11px] text-slate-300/80">
                  514 kabupaten/kota
                </p>
              </div>
              <div className="flex items-center justify-between px-1 pt-0.5 text-[10px] text-slate-400">
                <span>Estimasi 2026</span>
                <Link
                  to={klasikPath}
                  className="font-semibold text-slate-300 hover:text-white"
                  title="Buka dashboard klasik"
                >
                  Klasik
                </Link>
              </div>
            </>
          ) : null}
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-iq-line bg-white px-5 py-2.5 lg:px-7">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-[8px] border border-iq-line px-2.5 py-1.5 text-[12px] font-semibold text-iq-navy lg:hidden"
            >
              ≡
            </button>
            <div className="min-w-0">
              <p className="truncate text-[13px] font-bold text-iq-navy">
                KBKR Intelligence Dashboard
              </p>
              <p className="truncate text-[10.5px] text-slate-400">
                Kementerian Kependudukan dan Pembangunan Keluarga / BKKBN
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-3 sm:flex">
            <div className="text-right text-[10.5px] leading-tight">
              <p className="font-bold tracking-[0.08em] text-iq-navy uppercase">
                Pusat Intelijen KBKR
              </p>
              <p className="mt-0.5 font-medium text-iq-blue">Akses eksekutif</p>
            </div>
            <Link
              to={homePath}
              className="rounded-[8px] border border-iq-line bg-white px-2.5 py-1.5 text-[11.5px] font-semibold text-iq-navy transition hover:bg-iq-bg"
            >
              ≡ Menu
            </Link>
          </div>
        </header>

        <main className="flex-1 px-5 py-6 lg:px-7">
          <div className="mx-auto max-w-[1180px] space-y-5">{children}</div>
        </main>
      </div>
    </div>
  )
}
