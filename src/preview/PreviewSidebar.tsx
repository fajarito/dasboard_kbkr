import { Link, useLocation } from 'react-router-dom'
import { previewNav } from './previewData'

type PreviewSidebarProps = {
  open: boolean
  onClose: () => void
}

export function PreviewSidebar({ open, onClose }: PreviewSidebarProps) {
  const location = useLocation()

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-navy-950/50 transition-opacity lg:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={onClose}
        aria-hidden={!open}
      />

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[248px] flex-col bg-navy-900 text-white transition-transform duration-300 lg:static lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-start justify-between px-5 pt-6 pb-5">
          <div>
            <p className="text-[18px] font-extrabold tracking-tight">
              Kemendukbangga
            </p>
            <p className="mt-0.5 text-[12px] font-medium text-slate-400">
              Analytics Dashboard · Preview
            </p>
          </div>
          <button
            type="button"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-navy-800 hover:text-white lg:hidden"
            onClick={onClose}
            aria-label="Tutup menu"
          >
            <CloseIcon />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-4">
          {previewNav.map((item) => {
            const active =
              item.to === '/preview'
                ? location.pathname === '/preview'
                : 'matchPrefix' in item &&
                    typeof item.matchPrefix === 'string'
                  ? location.pathname.startsWith(item.matchPrefix)
                  : location.pathname === item.to

            return (
              <Link
                key={item.id}
                to={item.to}
                onClick={onClose}
                className={`flex items-center rounded-xl px-3 py-2.5 text-[13px] font-semibold transition-colors ${
                  active
                    ? 'bg-brand-500 text-white shadow-sm shadow-brand-500/30'
                    : 'bg-navy-800/70 text-slate-200 hover:bg-navy-700'
                }`}
              >
                {item.label}
              </Link>
            )
          })}

          <div className="mt-4 rounded-xl border border-navy-700 bg-navy-800/50 px-3 py-3">
            <p className="text-[10px] font-semibold tracking-[0.14em] text-slate-500">
              SERVICE STATISTICS
            </p>
            <ul className="mt-2 space-y-1.5 text-[12px] text-slate-300">
              <li>
                <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-input" />
                Input · Kapasitas
              </li>
              <li>
                <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-proses" />
                Proses · Aktivitas
              </li>
              <li>
                <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-output" />
                Output · Hasil
              </li>
            </ul>
          </div>
        </nav>

        <div className="space-y-2 px-4 pb-5">
          <div className="rounded-xl bg-navy-800 px-4 py-3 text-[12px]">
            <span className="font-medium text-slate-400">Data terakhir: </span>
            <span className="font-bold text-white">Oktober 2026</span>
          </div>
          <Link
            to="/"
            onClick={onClose}
            className="block rounded-xl px-4 py-2 text-center text-[11px] font-semibold text-slate-400 transition hover:bg-navy-800 hover:text-white"
          >
            Kembali ke app saat ini
          </Link>
        </div>
      </aside>
    </>
  )
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}
