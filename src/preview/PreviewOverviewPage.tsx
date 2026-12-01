import { Link } from 'react-router-dom'
import { MapSection } from '../components/MapSection'
import { PreviewComparisonBars, PreviewCoverageDonut } from './PreviewCharts'
import { PreviewFilterBar } from './PreviewFilterBar'
import { PreviewHeroKpis } from './PreviewHeroKpis'
import { PreviewIndicatorGrid } from './PreviewIndicatorGrid'
import { PreviewLayout } from './PreviewLayout'
import { previewSourceCaption, serviceSummary } from './previewData'

export function PreviewOverviewPage() {
  return (
    <PreviewLayout mobileTitle="Overview Preview">
      <div className="space-y-2">
        <p className="text-[12px] font-semibold tracking-[0.12em] text-brand-500 uppercase">
          Design preview
        </p>
        <h1 className="text-[24px] font-extrabold tracking-tight text-navy-950 sm:text-[28px]">
          Dashboard Indikator Prioritas Program KBKR
        </h1>
        <p className="max-w-3xl text-[13px] text-slate-500 sm:text-[14px]">
          Pemantauan capaian indikator dan sebaran wilayah prioritas secara
          nasional hingga wilayah. Preview lokal — OpenShift / route produksi
          tidak berubah. Sumber: {previewSourceCaption}.
        </p>
      </div>

      <PreviewFilterBar />
      <PreviewHeroKpis />
      <PreviewIndicatorGrid />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.35fr_1fr]">
        <PreviewComparisonBars />
        <PreviewCoverageDonut />
      </div>

      <section
        id="service"
        className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/30"
      >
        <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 className="text-[15px] font-bold text-navy-950">
              Audit Service Statistics
            </h2>
            <p className="mt-0.5 text-[12px] text-slate-500">
              Ringkasan Input → Proses → Output di Overview; detail di halaman
              Service Statistics.
            </p>
          </div>
          <Link
            to="/preview/service"
            className="inline-flex self-start rounded-xl border border-brand-500/40 bg-white px-3.5 py-2 text-[12px] font-semibold text-brand-500 transition hover:bg-navy-50"
          >
            Buka Service Statistics
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {serviceSummary.map((item) => (
            <div
              key={item.key}
              className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4"
            >
              <p
                className={`text-[11px] font-semibold tracking-[0.1em] uppercase ${
                  item.tone === 'input'
                    ? 'text-input'
                    : item.tone === 'proses'
                      ? 'text-proses'
                      : 'text-output'
                }`}
              >
                {item.label}
              </p>
              <p className="mt-2 text-[13px] font-semibold text-navy-900">
                {item.title}
              </p>
              <p className="mt-3 text-[28px] leading-none font-extrabold text-navy-950">
                {item.value}
              </p>
              <p className="mt-2 text-[12px] text-slate-500">{item.hint}</p>
            </div>
          ))}
        </div>
      </section>

      <div id="wilayah">
        <MapSection />
      </div>

      <section
        id="data"
        className="rounded-2xl border border-dashed border-slate-300 bg-white/60 px-5 py-4 text-[12px] text-slate-500"
      >
        <p className="font-semibold text-navy-900">Data & Sumber</p>
        <p className="mt-1">
          Preview memakai dummy Oktober 2026 yang sama dengan app produksi.
          File Figma baru belum bisa di-fetch (login wall) — lihat catatan di{' '}
          <code className="rounded bg-slate-100 px-1 py-0.5 text-[11px]">
            /preview
          </code>{' '}
          banner.
        </p>
      </section>
    </PreviewLayout>
  )
}
