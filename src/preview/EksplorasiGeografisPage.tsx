import { Link } from 'react-router-dom'
import { IndonesiaChoroplethMap } from '../components/IndonesiaChoroplethMap'
import { mapIndicatorById, valuesByCode } from '../data/mapIndicators'
import { provinceRanking } from './previewData'
import { PreviewShell } from './PreviewShell'
import { Card, Field, SectionEyebrow, StatusChip } from './ui'

const demand = mapIndicatorById['demand-satisfied']
const demandByCode = valuesByCode(demand.getRows())

export function EksplorasiGeografisPage() {
  return (
    <PreviewShell>
      <div className="space-y-2">
        <SectionEyebrow>Eksplorasi wilayah</SectionEyebrow>
        <h1 className="text-[26px] font-extrabold tracking-tight text-iq-navy sm:text-[28px]">
          Eksplorasi Geografis
        </h1>
        <p className="text-[13px] text-slate-500">
          Telusuri pola spasial dan bandingkan antarwilayah.
        </p>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-iq-line/80 bg-white p-4 shadow-sm lg:flex-row lg:items-end">
        <Field label="Indikator" value="Demand Satisfied" />
        <Field label="Periode" value="PK25" />
        <Field label="Sumber data" value="Semua sumber" />
        <StatusChip status="simulasi" label="Simulasi" />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.55fr_1fr]">
        <Card>
          <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
            <div>
              <p className="text-[12px] font-semibold text-iq-navy">Nasional</p>
              <h2 className="text-[16px] font-extrabold text-iq-navy">
                Distribusi antarprovinsi
              </h2>
              <p className="text-[12px] text-slate-500">Demand Satisfied</p>
            </div>
          </div>
          <IndonesiaChoroplethMap
            heightClassName="h-[320px] md:h-[380px]"
            showLegend={false}
            valuesByCode={demandByCode}
            valueKind={demand.kind}
            higherIsBetter={demand.higherIsBetter}
            formatValue={demand.formatValue}
            legendTitle="Demand Satisfied"
          />
          <div className="mt-3 flex items-center gap-2 text-[11px] text-slate-500">
            <span className="h-2 w-16 rounded-full bg-gradient-to-r from-[#dbeafe] to-[#1d4f86]" />
            Rendah → Tinggi · Demand Satisfied
          </div>
          <p className="mt-3 text-[11px] text-slate-400">
            Peta untuk eksplorasi, bukan publikasi statistik. Arahkan ke Jawa
            Barat untuk melihat ringkas profil wilayah.
          </p>
        </Card>

        <Card className="flex flex-col">
          <div className="mb-3">
            <h2 className="text-[15px] font-bold text-iq-navy">38 provinsi</h2>
            <p className="text-[11px] text-slate-400">
              Nilai regional adalah simulasi
            </p>
          </div>
          <div className="mb-3 flex gap-2">
            <input
              readOnly
              value="Cari wilayah..."
              className="flex-1 rounded-xl border border-iq-line bg-iq-bg px-3 py-2 text-[12px] text-slate-400"
            />
            <button
              type="button"
              className="rounded-xl border border-iq-line px-3 py-2 text-[12px] font-semibold"
            >
              Nilai tertinggi ▾
            </button>
          </div>
          <ul className="flex-1 space-y-1 overflow-auto">
            {provinceRanking.map((row) => (
              <li key={row.name}>
                <Link
                  to="/preview/profil"
                  className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-[13px] transition ${
                    row.active
                      ? 'bg-iq-blue-soft font-semibold text-iq-navy'
                      : 'hover:bg-iq-bg'
                  }`}
                >
                  <span>{row.name}</span>
                  <span className="tabular-nums">{row.value}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </PreviewShell>
  )
}
