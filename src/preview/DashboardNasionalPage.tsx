import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  comparisonRegions,
  nationalIndicators,
  quadrantPoints,
  simulatedProvinces,
} from './previewData'
import { BlueLegendBar, PreviewIndonesiaMap } from './PreviewIndonesiaMap'
import { PreviewModal, type PreviewModalKind } from './PreviewModals'
import { PreviewShell } from './PreviewShell'
import {
  Card,
  EmptyTrendPlot,
  FilterDropdown,
  SectionEyebrow,
  StatusChip,
} from './ui'

const MAP_INDICATORS = [
  { key: 'demandSatisfied' as const, label: 'Demand Satisfied' },
  { key: 'mcpr' as const, label: 'mCPR' },
  { key: 'unmetNeed' as const, label: 'Unmet Need KB' },
  { key: 'mkjp' as const, label: 'MKJP' },
]

export function DashboardNasionalPage() {
  const [modal, setModal] = useState<PreviewModalKind>(null)
  const [periode, setPeriode] = useState('PK25')
  const [wilayah, setWilayah] = useState('Nasional')
  const [mapIndIdx, setMapIndIdx] = useState(0)
  const [hoveredBubble, setHoveredBubble] = useState<
    (typeof quadrantPoints)[number] | null
  >(null)

  const activeMapInd = MAP_INDICATORS[mapIndIdx]

  const { valuesByCode, nameByCode } = useMemo(() => {
    const vals: Record<number, number> = {}
    const names: Record<number, string> = {}
    for (const p of simulatedProvinces) {
      vals[p.code] = p[activeMapInd.key]
      names[p.code] = p.name
    }
    return { valuesByCode: vals, nameByCode: names }
  }, [activeMapInd])

  // Quadrant geometry (SVG coordinates with fixed 560x260 aspect so circles stay round)
  const W = 560
  const H = 260
  const padL = 44
  const padR = 16
  const padT = 14
  const padB = 34
  const plotW = W - padL - padR
  const plotH = H - padT - padB
  const toX = (mcpr: number) => padL + (mcpr / 100) * plotW
  const toY = (unmet: number) => padT + ((40 - unmet) / 40) * plotH
  const splitX = toX(60.08)
  const splitY = toY(13.15)

  return (
    <PreviewShell variant="topnav">
      {/* Title & inline filter row matching figma-overview-desktop-1-top */}
      <div className="space-y-4">
        <div className="space-y-1.5">
          <SectionEyebrow>Cakupan nasional</SectionEyebrow>
          <h1 className="max-w-3xl text-[26px] leading-[1.2] font-extrabold tracking-tight text-iq-navy sm:text-[29px]">
            Indikator Prioritas Program Keluarga Berencana dan Kesehatan
            Reproduksi
          </h1>
          <p className="text-[13px] text-slate-500">
            Capaian 12 indikator program keluarga berencana dan kesehatan
            reproduksi.
          </p>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="flex flex-wrap items-end gap-2.5">
            <FilterDropdown
              label="Periode observasi"
              value={periode}
              onClick={() => setModal('periode')}
              compact
            />
            <FilterDropdown
              label="Wilayah"
              value={wilayah}
              onClick={() => setModal('wilayah')}
              compact
            />
          </div>
          <p className="pb-1 text-[11.5px] text-slate-400">
            Data simulasi • data pemodelan belum tersedia
          </p>
        </div>
      </div>

      {/* 12 Indikator Prioritas — 6x2 grid matching Figma */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-[14.5px] font-bold text-iq-navy">
            12 indikator prioritas
          </h2>
          <Link
            to="/preview/analisis"
            className="text-[11.5px] font-semibold text-iq-blue hover:underline"
          >
            Pilih indikator untuk membuka analisis lengkap ↗
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
          {nationalIndicators.map((item) => (
            <Link
              key={item.id}
              to={`/preview/analisis?indikator=${encodeURIComponent(item.slug)}`}
              className="group flex flex-col justify-between rounded-[10px] border border-iq-line bg-white p-3.5 shadow-[0_1px_2px_rgba(20,46,78,0.03)] transition hover:border-iq-blue/50 hover:shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold tracking-[0.06em] text-slate-400">
                    {item.id}
                  </span>
                  <span className="text-[11px] text-iq-blue/70 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-iq-blue">
                    ↗
                  </span>
                </div>
                <p className="mt-2 min-h-[32px] text-[12px] leading-[1.3] font-semibold text-iq-navy">
                  {item.label}
                </p>
                <p
                  className={`mt-2.5 leading-none font-extrabold tracking-tight tabular-nums ${
                    item.value === '—'
                      ? 'text-[22px] text-slate-300'
                      : item.isRange
                        ? 'text-[17px] text-iq-navy'
                        : 'text-[22px] text-iq-navy'
                  }`}
                >
                  {item.value}
                </p>
              </div>
              <div className="mt-3 pt-1">
                <StatusChip status={item.status} label={item.statusLabel} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Section 2: Sebaran dan Perkembangan Indikator */}
      <section className="space-y-3 pt-1">
        <div>
          <h2 className="text-[17px] font-extrabold text-iq-navy">
            Sebaran dan Perkembangan Indikator
          </h2>
          <p className="mt-0.5 text-[11.5px] text-slate-500">
            12 indikator • Nasional → Provinsi → Kabupaten/Kota
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.45fr_1fr]">
          <Card className="flex flex-col">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="text-[14px] font-bold text-iq-navy">
                  Peta Sebaran Indikator Indonesia
                </h3>
                <div className="mt-2 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      setMapIndIdx((i) => (i + 1) % MAP_INDICATORS.length)
                    }
                    className="inline-flex items-center gap-2 rounded-[8px] border border-iq-line bg-iq-bg px-3 py-1.5 text-[12px] font-semibold text-iq-navy transition hover:border-iq-blue/50"
                  >
                    <span>{activeMapInd.label}</span>
                    <span className="text-slate-400">▾</span>
                  </button>
                  <span className="text-[11px] text-slate-400">
                    Peta ilustratif • bukan statistik resmi wilayah
                  </span>
                </div>
              </div>
              <StatusChip status="simulasi-amber" label="Simulasi" />
            </div>

            <div className="mt-3 flex-1">
              <PreviewIndonesiaMap
                heightClassName="h-[250px] md:h-[280px]"
                valuesByCode={valuesByCode}
                nameByCode={nameByCode}
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <BlueLegendBar />
              <Link
                to="/preview/eksplorasi"
                className="text-[12px] font-semibold text-iq-blue hover:underline"
              >
                Buka eksplorasi →
              </Link>
            </div>
          </Card>

          <Card className="flex flex-col">
            <div>
              <h3 className="text-[14px] font-bold text-iq-navy">
                Tren Tiga Indikator
              </h3>
              <p className="mt-0.5 text-[11px] text-slate-400">
                Persentase • periode observasi yang sama
              </p>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-4 text-[11px] font-semibold">
              <span className="inline-flex items-center gap-1.5 text-slate-600">
                <span className="h-[2px] w-3.5 rounded bg-iq-mcpr" />
                mCPR
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-600">
                <span className="h-[2px] w-3.5 rounded bg-iq-unmet" />
                Unmet Need
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-600">
                <span className="h-[2px] w-3.5 rounded bg-iq-demand" />
                Demand Satisfied
              </span>
            </div>

            <div className="mt-5 flex-1">
              <EmptyTrendPlot
                message="Data historis belum tersedia"
                xLabel="Periode observasi sebanding"
                heightClassName="h-[245px]"
              />
            </div>
          </Card>
        </div>
      </section>

      {/* Section 3: Analisis Akses dan Pemenuhan Kebutuhan KB */}
      <section className="space-y-3 pt-1">
        <div>
          <h2 className="text-[17px] font-extrabold text-iq-navy">
            Analisis Akses dan Pemenuhan Kebutuhan KB
          </h2>
          <p className="mt-0.5 text-[11.5px] text-slate-500">
            Provinsi / Kabupaten/Kota • Data simulasi • Data pemodelan belum
            tersedia
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.35fr_1fr]">
          <Card className="flex flex-col">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-[14px] font-bold text-iq-navy">
                  Analisis Kuadran Wilayah
                </h3>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  X: mCPR • Y: Unmet Need • Warna: Demand Satisfied
                </p>
              </div>
              {hoveredBubble ? (
                <span className="rounded-[6px] bg-iq-blue-soft px-2 py-1 text-[10.5px] font-semibold text-iq-navy">
                  {hoveredBubble.name}: mCPR{' '}
                  {hoveredBubble.mcpr.toFixed(1).replace('.', ',')}% · UN{' '}
                  {hoveredBubble.unmet.toFixed(1).replace('.', ',')}%
                </span>
              ) : null}
            </div>

            <div className="mt-3 w-full">
              <svg
                viewBox={`0 0 ${W} ${H}`}
                className="h-auto w-full select-none"
                role="img"
                aria-label="Analisis kuadran mCPR vs Unmet Need"
              >
                {/* Exact pastel quadrant backgrounds sampled from Figma */}
                <rect
                  x={padL}
                  y={padT}
                  width={splitX - padL}
                  height={splitY - padT}
                  fill="#e8f0f8"
                />
                <rect
                  x={splitX}
                  y={padT}
                  width={padL + plotW - splitX}
                  height={splitY - padT}
                  fill="#f8e8e4"
                />
                <rect
                  x={padL}
                  y={splitY}
                  width={splitX - padL}
                  height={padT + plotH - splitY}
                  fill="#fcf0dc"
                />
                <rect
                  x={splitX}
                  y={splitY}
                  width={padL + plotW - splitX}
                  height={padT + plotH - splitY}
                  fill="#e0f0e8"
                />

                {/* Plot border */}
                <rect
                  x={padL}
                  y={padT}
                  width={plotW}
                  height={plotH}
                  fill="none"
                  stroke="#dbe3ee"
                  strokeWidth="1"
                />

                {/* Horizontal Y ticks (0–40%) */}
                {[0, 10, 20, 30, 40].map((v) => {
                  const y = toY(v)
                  return (
                    <g key={v}>
                      <line
                        x1={padL}
                        x2={padL + plotW}
                        y1={y}
                        y2={y}
                        stroke="#cbd5e1"
                        strokeOpacity="0.45"
                        strokeWidth="0.7"
                      />
                      <text
                        x={padL - 7}
                        y={y + 3}
                        textAnchor="end"
                        fontSize="9.5"
                        fill="#64748b"
                      >
                        {v}%
                      </text>
                    </g>
                  )
                })}

                {/* Vertical X ticks (0–100%) */}
                {[0, 25, 50, 75, 100].map((v) => {
                  const x = toX(v)
                  return (
                    <g key={v}>
                      <line
                        x1={x}
                        x2={x}
                        y1={padT}
                        y2={padT + plotH}
                        stroke="#cbd5e1"
                        strokeOpacity="0.45"
                        strokeWidth="0.7"
                      />
                      <text
                        x={x}
                        y={padT + plotH + 14}
                        textAnchor="middle"
                        fontSize="9.5"
                        fill="#64748b"
                      >
                        {v}%
                      </text>
                    </g>
                  )
                })}

                {/* Reference dashed crosshairs at mCPR 60,08% & Unmet Need 13,15% */}
                <line
                  x1={splitX}
                  x2={splitX}
                  y1={padT}
                  y2={padT + plotH}
                  stroke="#64748b"
                  strokeDasharray="4 3"
                  strokeWidth="1"
                />
                <line
                  x1={padL}
                  x2={padL + plotW}
                  y1={splitY}
                  y2={splitY}
                  stroke="#64748b"
                  strokeDasharray="4 3"
                  strokeWidth="1"
                />

                {/* Bubbles */}
                {quadrantPoints.map((p) => {
                  const fill =
                    p.tier === 'high'
                      ? '#1f9687'
                      : p.tier === 'mid'
                        ? '#e3a53a'
                        : '#d85c5c'
                  return (
                    <circle
                      key={p.name}
                      cx={toX(p.mcpr)}
                      cy={toY(p.unmet)}
                      r={p.r * 0.72}
                      fill={fill}
                      fillOpacity="0.86"
                      stroke="#ffffff"
                      strokeWidth="1.2"
                      className="cursor-pointer transition-opacity hover:opacity-100"
                      onMouseEnter={() => setHoveredBubble(p)}
                      onMouseLeave={() => setHoveredBubble(null)}
                    />
                  )
                })}

                {/* Axis labels */}
                <text
                  x={padL + plotW / 2}
                  y={H - 4}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="600"
                  fill="#64748b"
                >
                  mCPR (%)
                </text>
                <text
                  x={12}
                  y={padT + plotH / 2}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="600"
                  fill="#64748b"
                  transform={`rotate(-90 12 ${padT + plotH / 2})`}
                >
                  Unmet Need (%)
                </text>
              </svg>
            </div>

            <div className="mt-2 space-y-0.5 text-[10.5px] leading-relaxed text-slate-400">
              <p>Batas ilustrasi: mCPR 60,08% | Unmet Need 13,15%</p>
              <p>Merah: DS rendah • Kuning: sedang • Teal: tinggi</p>
              <p>
                Ukuran bubble: jumlah PUS bila tersedia; saat ini ilustratif.
              </p>
            </div>
          </Card>

          <Card className="flex flex-col justify-between">
            <div>
              <h3 className="text-[14px] font-bold text-iq-navy">
                Perbandingan Antarwilayah
              </h3>
              <p className="mt-0.5 text-[11px] text-slate-400">
                Unmet Need • mCPR • Demand Satisfied
              </p>

              <div className="relative mt-5">
                {/* Vertical reference lines for 0%, 50%, 100% */}
                <div className="pointer-events-none absolute inset-y-0 right-0 left-[74px]">
                  <div className="absolute inset-y-0 left-0 border-l border-dashed border-slate-200" />
                  <div className="absolute inset-y-0 left-1/2 border-l border-dashed border-slate-200" />
                  <div className="absolute inset-y-0 right-0 border-l border-dashed border-slate-200" />
                </div>

                <div className="relative space-y-5 py-1">
                  {comparisonRegions.map((row) => (
                    <div
                      key={row.name}
                      className="grid grid-cols-[66px_1fr] items-center gap-2"
                    >
                      <span className="text-[12px] font-semibold text-iq-navy">
                        {row.name}
                      </span>
                      <div className="relative h-5">
                        {/* Base track */}
                        <div className="absolute top-1/2 right-0 left-0 h-[1.5px] -translate-y-1/2 bg-slate-200" />
                        {/* Span connector from Unmet Need to Demand Satisfied */}
                        <div
                          className="absolute top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-slate-300/80"
                          style={{
                            left: `${row.unmet}%`,
                            width: `${row.demand - row.unmet}%`,
                          }}
                        />
                        {/* Unmet Need dot */}
                        <span
                          title={`Unmet Need ${row.unmet.toFixed(1).replace('.', ',')}%`}
                          className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-iq-unmet shadow-xs"
                          style={{ left: `${row.unmet}%` }}
                        />
                        {/* mCPR dot */}
                        <span
                          title={`mCPR ${row.mcpr.toFixed(1).replace('.', ',')}%`}
                          className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-iq-mcpr shadow-xs"
                          style={{ left: `${row.mcpr}%` }}
                        />
                        {/* Demand Satisfied dot */}
                        <span
                          title={`Demand Satisfied ${row.demand.toFixed(1).replace('.', ',')}%`}
                          className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-iq-demand shadow-xs"
                          style={{ left: `${row.demand}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* X-axis 0% / 50% / 100% */}
                <div className="mt-2 flex justify-between pl-[74px] text-[10px] font-medium tabular-nums text-slate-400">
                  <span>0%</span>
                  <span>50%</span>
                  <span>100%</span>
                </div>
              </div>
            </div>

            <div className="mt-5 border-t border-iq-line/70 pt-3">
              <div className="flex flex-wrap items-center gap-4 text-[11px] font-semibold">
                <span className="inline-flex items-center gap-1.5 text-slate-600">
                  <span className="h-2.5 w-2.5 rounded-full bg-iq-mcpr" />
                  mCPR
                </span>
                <span className="inline-flex items-center gap-1.5 text-slate-600">
                  <span className="h-2.5 w-2.5 rounded-full bg-iq-unmet" />
                  Unmet Need
                </span>
                <span className="inline-flex items-center gap-1.5 text-slate-600">
                  <span className="h-2.5 w-2.5 rounded-full bg-iq-demand" />
                  Demand Satisfied
                </span>
              </div>
              <p className="mt-2 text-[10.5px] text-slate-400">
                Wilayah A–E adalah data simulasi, bukan statistik resmi.
              </p>
            </div>
          </Card>
        </div>
      </section>

      <PreviewModal
        open={modal}
        onClose={() => setModal(null)}
        selectedIndicator={activeMapInd.label}
        selectedPeriode={periode}
        onSelectPeriode={setPeriode}
        selectedWilayah={wilayah}
        onSelectWilayah={setWilayah}
      />
    </PreviewShell>
  )
}
