import { Link } from 'react-router-dom'
import { IndonesiaChoroplethMap } from '../components/IndonesiaChoroplethMap'
import { mapIndicatorById, valuesByCode } from '../data/mapIndicators'
import {
  comparisonRegions,
  nationalIndicators,
  quadrantPoints,
} from './previewData'
import { PreviewShell } from './PreviewShell'
import { Card, Field, SectionEyebrow, StatusChip } from './ui'

const demand = mapIndicatorById['demand-satisfied']
const demandByCode = valuesByCode(demand.getRows())

export function DashboardNasionalPage() {
  return (
    <PreviewShell variant="topnav">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2">
          <SectionEyebrow>Cakupan nasional</SectionEyebrow>
          <h1 className="max-w-3xl text-[26px] leading-tight font-extrabold tracking-tight text-iq-navy sm:text-[30px]">
            Indikator Prioritas Program Keluarga Berencana dan Kesehatan
            Reproduksi
          </h1>
          <p className="max-w-2xl text-[13px] text-slate-500">
            Capaian 12 indikator program keluarga berencana dan kesehatan
            reproduksi.
          </p>
        </div>
        <p className="text-[12px] text-slate-400">
          Data simulasi · data pemodelan belum tersedia
        </p>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-iq-line/80 bg-white p-4 shadow-sm sm:flex-row sm:items-end">
        <Field label="Periode observasi" value="PK25" />
        <Field label="Wilayah" value="Nasional" />
      </div>

      <section className="space-y-3">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-[15px] font-bold text-iq-navy">
            12 indikator prioritas
          </h2>
          <Link
            to="/preview/analisis"
            className="text-[12px] font-semibold text-iq-blue hover:underline"
          >
            Pilih indikator untuk membuka analisis lengkap ↗
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
          {nationalIndicators.map((item) => (
            <Link
              key={item.id}
              to="/preview/analisis"
              className="rounded-2xl border border-iq-line/80 bg-white p-3.5 shadow-sm shadow-slate-200/30 transition hover:border-iq-blue/40"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-[10px] font-semibold text-slate-400">
                  {item.id}
                </p>
                <span className="text-[11px] text-iq-blue">↗</span>
              </div>
              <p className="mt-2 min-h-[32px] text-[12px] leading-snug font-semibold text-iq-navy">
                {item.label}
              </p>
              <p className="mt-3 text-[22px] leading-none font-extrabold tracking-tight text-iq-navy">
                {item.value}
              </p>
              <div className="mt-3">
                <StatusChip status={item.status} label={item.statusLabel} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <div>
          <h2 className="text-[18px] font-extrabold text-iq-navy">
            Sebaran dan Perkembangan Indikator
          </h2>
          <p className="mt-0.5 text-[12px] text-slate-500">
            Indikator · Nasional → Provinsi → Kabupaten/Kota
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.45fr_1fr]">
          <Card>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-[14px] font-bold text-iq-navy">
                  Peta Sebaran Indikator Indonesia
                </h3>
                <p className="text-[11px] text-slate-400">
                  Peta ilustratif · bukan statistik resmi wilayah
                </p>
              </div>
              <StatusChip status="simulasi" label="Simulasi" />
            </div>
            <div className="mb-3 inline-flex rounded-xl border border-iq-line bg-iq-bg px-3 py-2 text-[12px] font-semibold">
              Demand Satisfied ▾
            </div>
            <IndonesiaChoroplethMap
              heightClassName="h-[260px] md:h-[300px]"
              showLegend={false}
              valuesByCode={demandByCode}
              valueKind={demand.kind}
              higherIsBetter={demand.higherIsBetter}
              formatValue={demand.formatValue}
              legendTitle="Demand Satisfied"
            />
            <div className="mt-3 flex items-center justify-between gap-3 text-[12px]">
              <p className="text-slate-400">Rendah → Tinggi</p>
              <Link
                to="/preview/eksplorasi"
                className="font-semibold text-iq-blue hover:underline"
              >
                Buka eksplorasi →
              </Link>
            </div>
          </Card>

          <Card className="flex flex-col">
            <h3 className="text-[14px] font-bold text-iq-navy">
              Tren Tiga Indikator
            </h3>
            <p className="mt-0.5 text-[11px] text-slate-400">
              Persentase · periode observasi yang sama
            </p>
            <div className="mt-3 flex flex-wrap gap-3 text-[11px] font-semibold">
              <span className="text-iq-mcpr">— mCPR</span>
              <span className="text-iq-unmet">— Unmet Need</span>
              <span className="text-iq-demand">— Demand Satisfied</span>
            </div>
            <div className="mt-6 flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-iq-line bg-iq-bg/70 px-4 py-10 text-center">
              <p className="text-[14px] font-semibold text-iq-navy">
                Data historis belum tersedia
              </p>
              <p className="mt-1 text-[12px] text-slate-500">
                Periode observasi sebanding
              </p>
            </div>
          </Card>
        </div>
      </section>

      <section className="space-y-3">
        <div>
          <h2 className="text-[16px] font-extrabold text-iq-navy">
            Analisis Akses dan Pemenuhan Kebutuhan KB
          </h2>
          <p className="mt-0.5 text-[12px] text-slate-500">
            Provinsi / Kabupaten/Kota · Data simulasi · Data pemodelan belum
            tersedia
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.35fr_1fr]">
          <Card>
            <h3 className="text-[14px] font-bold text-iq-navy">
              Analisis Kuadran Wilayah
            </h3>
            <p className="mt-0.5 text-[11px] text-slate-400">
              X: mCPR · Y: Unmet Need · Warna: Demand Satisfied
            </p>
            <div className="relative mt-4 h-[260px] overflow-hidden rounded-xl border border-iq-line">
              <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
                <div className="bg-[#dbeafe]/60" />
                <div className="bg-[#fecaca]/50" />
                <div className="bg-[#fed7aa]/45" />
                <div className="bg-[#bbf7d0]/50" />
              </div>
              <svg viewBox="0 0 100 40" className="absolute inset-0 h-full w-full">
                {quadrantPoints.map((p, i) => (
                  <circle
                    key={i}
                    cx={p.x}
                    cy={40 - p.y}
                    r={p.r / 4}
                    fill={
                      p.tone === 'high'
                        ? '#2f9e7a'
                        : p.tone === 'low'
                          ? '#d4537a'
                          : '#c47a2c'
                    }
                    opacity={0.85}
                  />
                ))}
              </svg>
              <div className="absolute bottom-2 left-2 text-[10px] text-slate-500">
                mCPR 0–100%
              </div>
              <div className="absolute top-2 left-2 text-[10px] text-slate-500">
                Unmet Need
              </div>
            </div>
            <p className="mt-3 text-[11px] leading-relaxed text-slate-400">
              Batas ilustrasi: mCPR 60,08% | Unmet Need 13,15%. Ukuran bubble:
              jumlah PUS (ilustratif).
            </p>
          </Card>

          <Card>
            <h3 className="text-[14px] font-bold text-iq-navy">
              Perbandingan Antarwilayah
            </h3>
            <p className="mt-0.5 text-[11px] text-slate-400">
              Unmet Need · mCPR · Demand Satisfied
            </p>
            <div className="mt-4 space-y-4">
              {comparisonRegions.map((row) => (
                <div key={row.name}>
                  <p className="mb-1.5 text-[12px] font-semibold text-iq-navy">
                    {row.name}
                  </p>
                  <div className="relative h-3 rounded-full bg-iq-bg">
                    <span
                      className="absolute top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-iq-mcpr"
                      style={{ left: `${row.mcpr}%` }}
                    />
                    <span
                      className="absolute top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-iq-unmet"
                      style={{ left: `${row.unmet * 2.2}%` }}
                    />
                    <span
                      className="absolute top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-iq-demand"
                      style={{ left: `${row.demand}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-3 text-[11px] font-semibold">
              <span className="text-iq-mcpr">● mCPR</span>
              <span className="text-iq-unmet">● Unmet Need</span>
              <span className="text-iq-demand">● Demand Satisfied</span>
            </div>
            <p className="mt-3 text-[11px] text-slate-400">
              Wilayah A–E adalah data simulasi, bukan statistik resmi.
            </p>
          </Card>
        </div>
      </section>
    </PreviewShell>
  )
}
