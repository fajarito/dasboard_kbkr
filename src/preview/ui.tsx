import type { ReactNode } from 'react'
import type { IndicatorYoy } from '../data/estimasi2026'
import { formatYoyDelta } from '../data/estimasi2026'
import type { IqStatus } from './previewData'

export function StatusChip({
  status,
  label,
}: {
  status: IqStatus
  label: string
}) {
  const tone =
    status === 'simulasi-blue'
      ? 'bg-iq-blue-soft text-iq-blue'
      : status === 'simulasi-amber'
        ? 'bg-iq-sim-bg text-iq-sim'
        : status === 'rentang'
          ? 'bg-iq-ref-bg text-iq-ref'
          : status === 'referensi'
            ? 'bg-iq-ref-bg text-iq-ref'
            : status === 'model' || status === 'penyesuaian'
              ? 'bg-iq-violet-bg text-iq-violet'
              : status === 'rutin'
                ? 'bg-iq-blue-soft text-iq-blue'
                : 'bg-iq-muted-bg text-slate-500'

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.01em] ${tone}`}
    >
      {label}
    </span>
  )
}

export function YoyChange({
  yoy,
  onDark = false,
}: {
  yoy: IndicatorYoy | null
  onDark?: boolean
}) {
  if (!yoy) return null

  const tone =
    yoy.direction === 'up'
      ? onDark
        ? 'text-[#7ddea8]'
        : 'text-[#1f7a55]'
      : yoy.direction === 'down'
        ? onDark
          ? 'text-[#f0a0a0]'
          : 'text-[#c24141]'
        : onDark
          ? 'text-slate-300'
          : 'text-slate-500'

  const arrow =
    yoy.direction === 'up' ? '▲' : yoy.direction === 'down' ? '▼' : '–'

  return (
    <p
      className={`mt-2 inline-flex items-start gap-1 text-[11px] leading-snug font-semibold tabular-nums ${tone}`}
    >
      <span aria-hidden className="mt-px">
        {arrow}
      </span>
      <span>
        {formatYoyDelta(yoy.delta)} dibandingkan tahun lalu
      </span>
    </p>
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
      className={`rounded-[10px] border border-iq-line bg-white p-4 shadow-[0_1px_2px_rgba(20,46,78,0.04)] sm:p-5 ${className}`}
    >
      {children}
    </section>
  )
}

export function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-[10px] font-bold tracking-[0.14em] text-iq-blue uppercase">
      {children}
    </p>
  )
}

export function FilterDropdown({
  label,
  value,
  onClick,
  compact = false,
}: {
  label: string
  value: string
  onClick?: () => void
  compact?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group text-left transition ${
        compact ? 'min-w-[165px]' : 'min-w-[160px] flex-1'
      }`}
    >
      <span className="mb-1 block text-[9.5px] font-bold tracking-[0.12em] text-slate-400 uppercase">
        {label}
      </span>
      <div className="flex items-center justify-between gap-2 rounded-[8px] border border-iq-line bg-white px-3 py-2 text-[12.5px] font-semibold text-iq-navy transition group-hover:border-iq-blue/60">
        <span className="truncate">{value}</span>
        <span className="text-[11px] text-slate-400">▾</span>
      </div>
    </button>
  )
}

/** Empty trend chart frame matching Figma's 0–100% gridded empty plot state. */
export function EmptyTrendPlot({
  message = 'Data historis belum tersedia',
  xLabel = 'Periode observasi sebanding',
  heightClassName = 'h-[220px]',
}: {
  message?: string
  xLabel?: string
  heightClassName?: string
}) {
  const ticks = ['100%', '75%', '50%', '25%', '0%']
  return (
    <div className={`relative flex flex-col ${heightClassName}`}>
      <div className="relative flex-1">
        <div className="flex h-full flex-col justify-between">
          {ticks.map((tick) => (
            <div key={tick} className="flex items-center gap-2.5">
              <span className="w-8 text-right text-[10px] font-medium tabular-nums text-slate-400">
                {tick}
              </span>
              <div className="h-px flex-1 border-t border-dashed border-slate-200/90" />
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-0 left-10 flex items-center justify-center">
          <div className="rounded-lg border border-iq-line/80 bg-white/95 px-3.5 py-2 text-center shadow-xs">
            <p className="text-[12px] font-semibold text-slate-500">
              {message}
            </p>
          </div>
        </div>
      </div>
      <p className="mt-2 pl-10 text-center text-[10px] font-medium text-slate-400">
        {xLabel}
      </p>
    </div>
  )
}
