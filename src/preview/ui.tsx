import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { IqStatus } from './previewData'

export function StatusChip({
  status,
  label,
}: {
  status: IqStatus
  label: string
}) {
  const tone =
    status === 'simulasi'
      ? 'bg-iq-sim-bg text-iq-sim'
      : status === 'rentang'
        ? 'bg-iq-warn-bg text-[#7a6a2f]'
        : status === 'referensi'
          ? 'bg-iq-ref-bg text-[#1f7a55]'
          : status === 'model'
            ? 'bg-[#efe8fb] text-[#6b3fa0]'
            : status === 'penyesuaian'
              ? 'bg-[#efe8fb] text-[#6b3fa0]'
              : status === 'rutin'
                ? 'bg-iq-blue-soft text-iq-blue'
                : 'bg-iq-muted-bg text-slate-500'

  return (
    <span
      className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ${tone}`}
    >
      {label}
    </span>
  )
}

export function PreviewBanner() {
  return (
    <div className="border-b border-amber-200/80 bg-[#fff8eb] px-4 py-2 text-[11px] text-[#8a5a12] sm:px-6">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2">
        <p className="font-semibold">
          Design preview · matched to public Figma frames (Dev Mode inspect still
          needs login)
        </p>
        <Link
          to="/"
          className="rounded-lg border border-amber-300/80 bg-white px-2.5 py-1 text-[11px] font-semibold text-iq-navy transition hover:bg-amber-50"
        >
          ← Current app
        </Link>
      </div>
    </div>
  )
}

export function TopBar({ compact }: { compact?: boolean }) {
  return (
    <header
      className={`flex items-center justify-between gap-4 border-b border-iq-line bg-white px-4 sm:px-6 ${
        compact ? 'py-2.5' : 'py-3'
      }`}
    >
      <div className="min-w-0">
        <p className="truncate text-[13px] font-bold text-iq-navy">
          KBKR Intelligence Dashboard
        </p>
        <p className="truncate text-[11px] text-slate-500">
          Kementerian Kependudukan dan Pembangunan Keluarga / BKKBN
        </p>
      </div>
      <div className="hidden items-center gap-3 text-[11px] sm:flex">
        <div className="text-right">
          <p className="font-semibold tracking-[0.08em] text-iq-navy uppercase">
            Pusat Intelijen KBKR
          </p>
          <p className="text-iq-blue">Akses eksekutif</p>
        </div>
        <button
          type="button"
          className="rounded-lg border border-iq-line px-2.5 py-1.5 font-semibold text-iq-navy"
        >
          ≡ Menu
        </button>
      </div>
    </header>
  )
}

export function Field({
  label,
  value,
}: {
  label: string
  value: string
}) {
  return (
    <label className="block min-w-[140px] flex-1">
      <span className="mb-1 block text-[10px] font-semibold tracking-[0.12em] text-slate-400 uppercase">
        {label}
      </span>
      <div className="flex items-center justify-between gap-2 rounded-xl border border-iq-line bg-white px-3 py-2.5 text-[13px] font-semibold text-iq-navy">
        <span className="truncate">{value}</span>
        <span className="text-slate-400">▾</span>
      </div>
    </label>
  )
}

export function Card({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <section
      className={`rounded-2xl border border-iq-line/80 bg-white p-4 shadow-sm shadow-slate-200/40 sm:p-5 ${className}`}
    >
      {children}
    </section>
  )
}

export function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-[11px] font-semibold tracking-[0.14em] text-iq-blue uppercase">
      {children}
    </p>
  )
}
