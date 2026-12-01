import { useState } from 'react'
import { Link } from 'react-router-dom'
import { detailPathByOverviewId } from '../data/remainingIndicators'
import type { Indicator } from '../data/overview'
import { allIndicators, heroIndicatorIds } from './previewData'

export function PreviewIndicatorGrid() {
  const [expanded, setExpanded] = useState(false)
  const rest = allIndicators.filter(
    (item) =>
      !(heroIndicatorIds as readonly string[]).includes(item.id) || expanded,
  )
  const visible = expanded ? allIndicators : rest

  return (
    <section className="space-y-3 rounded-2xl border border-slate-200/80 bg-white/70 p-4 shadow-sm shadow-slate-200/30 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-[15px] font-bold text-navy-950">
            {expanded ? '12 Indikator Prioritas' : 'Indikator lainnya'}
          </h2>
          <p className="mt-0.5 text-[12px] text-slate-500">
            {expanded
              ? 'Semua kartu indikator dalam satu grid.'
              : 'Delapan indikator di luar ringkasan kritis.'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          className="self-start rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-[12px] font-semibold text-navy-900 transition hover:border-brand-500/40 hover:text-brand-600"
        >
          {expanded ? 'Tampilkan ringkas' : 'Lihat semua 12 indikator'}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
        {visible.map((item) => (
          <PreviewIndicatorCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}

function PreviewIndicatorCard({ item }: { item: Indicator }) {
  const pending = item.status === 'pending'
  const href = detailPathByOverviewId[item.id]
  const card = (
    <article
      className={`rounded-2xl border p-3.5 transition ${
        pending
          ? 'border-[#e8c98a] bg-[#f7edd8]'
          : 'border-slate-200/80 bg-white hover:border-brand-500/40'
      }`}
    >
      <p
        className={`text-[10px] font-semibold tracking-[0.06em] uppercase ${
          pending ? 'text-[#9a6b2f]' : 'text-slate-400'
        }`}
      >
        {item.id} {toTitleCase(item.label)}
      </p>
      <p className="mt-2 text-[22px] leading-none font-extrabold tracking-tight text-navy-950">
        {item.value}
      </p>
      <div className="mt-2 min-h-[18px]">
        {pending ? (
          <p className="text-[11px] font-semibold text-[#b45309]">
            {item.pendingLabel}
          </p>
        ) : item.delta ? (
          <p className="inline-flex items-center gap-1 text-[11px] font-semibold text-trend">
            {item.direction === 'up' ? '▲' : '▼'} {item.delta}
          </p>
        ) : item.note ? (
          <p className="text-[10px] leading-snug font-medium text-slate-400">
            {item.note}
          </p>
        ) : null}
      </div>
    </article>
  )

  if (!href) return card
  return (
    <Link to={href} aria-label={`Buka detail ${item.label}`}>
      {card}
    </Link>
  )
}

function toTitleCase(label: string) {
  if (label.includes('%') || label === 'mCPR' || label === 'DCR' || label === 'MII' || label === 'IKP' || label === 'KTD') {
    return label
  }
  return label
    .toLowerCase()
    .split(' ')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}
