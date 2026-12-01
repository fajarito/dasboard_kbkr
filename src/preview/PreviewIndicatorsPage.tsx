import { Link } from 'react-router-dom'
import { detailPathByOverviewId } from '../data/remainingIndicators'
import { allIndicators } from './previewData'
import { PreviewLayout } from './PreviewLayout'

export function PreviewIndicatorsPage() {
  return (
    <PreviewLayout mobileTitle="12 Indikator">
      <div>
        <h1 className="text-[22px] font-extrabold tracking-tight text-navy-950 sm:text-[26px]">
          12 Indikator Prioritas
        </h1>
        <p className="mt-1 max-w-3xl text-[13px] text-slate-500 sm:text-[14px]">
          Katalog indikator pada jalur preview. Kartu mengarah ke halaman detail
          produksi yang sudah ada.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {allIndicators.map((item) => {
          const href = detailPathByOverviewId[item.id]
          const pending = item.status === 'pending'
          const card = (
            <article
              className={`h-full rounded-2xl border p-4 shadow-sm shadow-slate-200/30 transition ${
                pending
                  ? 'border-[#e8c98a] bg-[#f7edd8]'
                  : 'border-slate-200/80 bg-white hover:border-brand-500/40'
              }`}
            >
              <p className="text-[11px] font-semibold tracking-[0.08em] text-slate-400 uppercase">
                {item.id}
              </p>
              <h2 className="mt-1 text-[16px] font-bold text-navy-950">
                {item.label}
              </h2>
              <p className="mt-3 text-[28px] leading-none font-extrabold text-navy-950">
                {item.value}
              </p>
              {pending ? (
                <p className="mt-3 text-[12px] font-semibold text-[#b45309]">
                  {item.pendingLabel}
                </p>
              ) : item.note ? (
                <p className="mt-3 text-[12px] text-slate-500">{item.note}</p>
              ) : null}
            </article>
          )

          if (!href) return <div key={item.id}>{card}</div>
          return (
            <Link key={item.id} to={href} aria-label={`Detail ${item.label}`}>
              {card}
            </Link>
          )
        })}
      </div>
    </PreviewLayout>
  )
}
