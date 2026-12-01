import { Link } from 'react-router-dom'
import { detailPathByOverviewId } from '../data/remainingIndicators'
import type { Indicator } from '../data/overview'
import { heroIndicators } from './previewData'

const heroBlurb: Record<string, string> = {
  '01': 'Prioritas penurunan kebutuhan yang tidak terpenuhi',
  '02': 'Cakupan kontrasepsi modern nasional',
  '05': 'Permintaan KB modern yang terpenuhi',
  '03': 'Kehamilan dengan risiko 4T',
}

export function PreviewHeroKpis() {
  return (
    <section className="space-y-3">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h2 className="text-[15px] font-bold text-navy-950">
            Ringkasan capaian nasional
          </h2>
          <p className="mt-0.5 text-[12px] text-slate-500">
            Empat indikator kritis di viewport pertama — sesuai hierarki desain
            review.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {heroIndicators.map((item) => (
          <HeroCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}

function HeroCard({ item }: { item: Indicator }) {
  const href = detailPathByOverviewId[item.id]
  const card = (
    <article className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm shadow-slate-200/40 transition hover:border-brand-500/40 hover:shadow-md hover:shadow-brand-500/10">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-500 via-[#5b8aef] to-transparent opacity-80" />
      <div className="flex items-start justify-between gap-2">
        <p className="text-[11px] font-semibold tracking-[0.08em] text-slate-400 uppercase">
          {item.id} · {item.label}
        </p>
        {item.delta ? (
          <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-trend">
            {item.direction === 'up' ? '▲' : '▼'} {item.delta}
          </span>
        ) : null}
      </div>
      <p className="mt-3 text-[32px] leading-none font-extrabold tracking-tight text-navy-950">
        {item.value}
      </p>
      <p className="mt-3 text-[12px] leading-snug text-slate-500">
        {heroBlurb[item.id] ?? item.note ?? 'Capaian nasional'}
      </p>
    </article>
  )

  if (!href) return card
  return (
    <Link to={href} aria-label={`Buka detail ${item.label}`}>
      {card}
    </Link>
  )
}
