import { type ReactNode } from 'react'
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
}

export function PreviewShell({ children }: PreviewShellProps) {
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

  return (
    <div className="min-h-svh bg-iq-bg text-iq-navy">
      <header className="sticky top-0 z-30 border-b border-iq-line bg-white">
        <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-x-6 gap-y-2.5 px-5 py-3 lg:px-7">
          <div className="min-w-0">
            <p className="text-[10px] font-extrabold tracking-[0.12em] text-iq-navy">
              KBKR ANALYTICS
              <span className="ml-2 font-medium tracking-[0.04em] text-slate-400">
                · KEMENDUKBANGGA / BKKBN
              </span>
            </p>
            <p className="mt-1 text-[13.5px] leading-tight font-extrabold tracking-tight text-iq-navy">
              Dashboard Indikator Prioritas KBKR
            </p>
            <p className="mt-0.5 text-[10.5px] text-slate-400">
              Program Keluarga Berencana dan Kesehatan Reproduksi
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
