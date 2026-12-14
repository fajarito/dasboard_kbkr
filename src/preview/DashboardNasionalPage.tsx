import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  formatEstimasiPct,
  mapValuesForIndicator,
  parseWilayahLabel,
  pk2025ForWilayah,
  quadrantRegions,
  rankedRegions,
  trendForIndicator,
  valueForWilayah,
  yoyChangeForWilayah,
  indicatorBySlug,
  estimasiProvinces,
} from '../data/estimasi2026'
import {
  nationalIndicators,
  readStoredWilayahLabel,
  SUMBER_DATA_LABEL,
  SUMBER_DATA_MODEL,
  wilayahIndicators,
  writeStoredWilayahLabel,
} from './previewData'
import { BlueLegendBar, PreviewIndonesiaMap } from './PreviewIndonesiaMap'
import { PreviewModal, type PreviewModalKind } from './PreviewModals'
import { PreviewShell } from './PreviewShell'
import {
  analisisPath,
  eksplorasiPath,
  eksplorasiProvinsiPath,
} from './paths'
import { TrendPlot } from './TrendPlot'
import {
  Card,
  FilterDropdown,
  SectionEyebrow,
  StatusChip,
  YoyChange,
} from './ui'

const MAP_INDICATORS = wilayahIndicators.slice(0, 4)

const COMPARISON_INDICATORS = [
  { slug: 'unmet-need', label: 'Unmet Need', barClass: 'bg-iq-unmet' },
  { slug: 'mcpr', label: 'mCPR', barClass: 'bg-iq-mcpr' },
  {
    slug: 'demand-satisfied',
    label: 'Demand Satisfied',
    barClass: 'bg-iq-demand',
  },
] as const

type ComparisonSlug = (typeof COMPARISON_INDICATORS)[number]['slug']

const COMPARISON_SORTS = [
  { id: 'value-desc', label: 'Nilai tertinggi' },
  { id: 'value-asc', label: 'Nilai terendah' },
  { id: 'name-asc', label: 'Nama A–Z' },
  { id: 'name-desc', label: 'Nama Z–A' },
] as const

type ComparisonSort = (typeof COMPARISON_SORTS)[number]['id']

function sortComparisonRows(
  rows: Array<{ key: string; name: string; value: number | null }>,
  sort: ComparisonSort,
) {
  return [...rows].sort((a, b) => {
    if (sort === 'name-asc') return a.name.localeCompare(b.name, 'id')
    if (sort === 'name-desc') return b.name.localeCompare(a.name, 'id')
    if (a.value == null && b.value == null) return a.name.localeCompare(b.name, 'id')
    if (a.value == null) return 1
    if (b.value == null) return -1
    return sort === 'value-asc' ? a.value - b.value : b.value - a.value
  })
}

export function DashboardNasionalPage() {
  const navigate = useNavigate()
  const [modal, setModal] = useState<PreviewModalKind>(null)
  const [periode, setPeriode] = useState(SUMBER_DATA_MODEL)
  const [wilayahLabel, setWilayahLabel] = useState(readStoredWilayahLabel)
  const [mapIndIdx, setMapIndIdx] = useState(0)
  const [comparisonSlug, setComparisonSlug] =
    useState<ComparisonSlug>('unmet-need')
  const [comparisonSort, setComparisonSort] =
    useState<ComparisonSort>('value-desc')
  const comparisonListRef = useRef<HTMLDivElement>(null)
  const [hoveredBubble, setHoveredBubble] = useState<{
    name: string
    mcpr: number
    unmet: number
    ds: number
  } | null>(null)

  const wilayah = parseWilayahLabel(wilayahLabel)
  const activeMapInd = MAP_INDICATORS[mapIndIdx]
  const mapData = mapValuesForIndicator(activeMapInd.slug, wilayah)
  const bubbles = useMemo(() => quadrantRegions(wilayah), [wilayah])
  const comparisonIndicator =
    COMPARISON_INDICATORS.find((item) => item.slug === comparisonSlug) ??
    COMPARISON_INDICATORS[0]
  const comparison = useMemo(
    () =>
      sortComparisonRows(
        rankedRegions(comparisonSlug, wilayah).filter((row) => row.value != null),
        comparisonSort,
      ),
    [comparisonSlug, comparisonSort, wilayah],
  )
  const comparisonScope =
    wilayah.level === 'nasional'
      ? `${comparison.length} provinsi`
      : `${comparison.length} kabupaten/kota`
  const comparisonSortLabel =
    COMPARISON_SORTS.find((item) => item.id === comparisonSort)?.label ??
    COMPARISON_SORTS[0].label

  useEffect(() => {
    comparisonListRef.current?.scrollTo({ top: 0 })
  }, [comparisonSlug, comparisonSort, wilayah.label])

  const cards = nationalIndicators.map((item) => {
    const value =
      periode === 'PK 2025'
        ? pk2025ForWilayah(item.slug, wilayah)
        : valueForWilayah(item.slug, wilayah)
    return {
      ...item,
      value: formatEstimasiPct(value ?? null),
      yoy: yoyChangeForWilayah(item.slug, wilayah, periode),
    }
  })

  const trendSeries = ['mcpr', 'unmet-need', 'demand-satisfied'].map((slug) => {
    const trend = trendForIndicator(slug, wilayah)
    return {
      key: slug,
      label: indicatorBySlug(slug).label,
      points: trend.points,
      grain: trend.grain,
      caption: trend.caption,
    }
  })
  const trendCaption = trendSeries[0]?.caption ?? ''
  const trendX =
    trendSeries.some((s) => s.grain === 'window') &&
    trendSeries.every((s) => s.points.length < 2 || s.grain === 'window')
      ? 'Jendela observasi'
      : 'Tahun'

  const W = 560
  const H = 260
  const padL = 44
  const padR = 16
  const padT = 14
  const padB = 34
  const plotW = W - padL - padR
  const plotH = H - padT - padB
  const toX = (mcpr: number) => padL + (mcpr / 100) * plotW
  const toY = (unmet: number) => padT + ((40 - Math.min(unmet, 40)) / 40) * plotH
  const splitMcpr = valueForWilayah('mcpr', wilayah) ?? 60
  const splitUnmet = valueForWilayah('unmet-need', wilayah) ?? 14
  const splitX = toX(splitMcpr)
  const splitY = toY(splitUnmet)

  const eyebrow =
    wilayah.level === 'nasional'
      ? 'Cakupan nasional'
      : wilayah.level === 'provinsi'
        ? 'Cakupan provinsi'
        : 'Cakupan kabupaten/kota'

  return (
    <PreviewShell variant="topnav">
      <div className="space-y-4">
        <div className="space-y-1.5">
          <SectionEyebrow>{eyebrow}</SectionEyebrow>
          <h1 className="max-w-3xl text-[26px] leading-[1.2] font-extrabold tracking-tight text-iq-navy sm:text-[29px]">
            Indikator Prioritas Program Keluarga Berencana dan Kesehatan
            Reproduksi
          </h1>
          <p className="text-[13px] text-slate-500">
            Capaian 12 indikator program keluarga berencana dan kesehatan
            reproduksi · {wilayah.label}.
          </p>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="flex flex-wrap items-end gap-2.5">
            <FilterDropdown
              label={SUMBER_DATA_LABEL}
              value={periode}
              onClick={() => setModal('periode')}
              compact
            />
            <FilterDropdown
              label="Wilayah"
              value={wilayah.label}
              onClick={() => setModal('wilayah')}
              compact
            />
          </div>
          <p className="pb-1 text-[11.5px] text-slate-400">
            Estimasi 2026 · Pendataan Keluarga 2025 · SIGA
          </p>
        </div>
      </div>

      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-[14.5px] font-bold text-iq-navy">
            12 indikator prioritas
          </h2>
          <Link
            to={analisisPath}
            className="text-[11.5px] font-semibold text-iq-blue hover:underline"
          >
            Pilih indikator untuk membuka analisis lengkap ↗
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
          {cards.map((item) => (
            <Link
              key={item.id}
              to={`${analisisPath}?indikator=${encodeURIComponent(item.slug)}`}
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
                      : 'text-[22px] text-iq-navy'
                  }`}
                >
                  {item.value}
                </p>
                {item.yoy ? (
                  <YoyChange yoy={item.yoy} />
                ) : (
                  <p className="mt-2 text-[10px] leading-snug text-slate-400">
                    {item.caption}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </section>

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
                    {indicatorBySlug(activeMapInd.slug).caption} · klik provinsi
                    untuk drill-down
                  </span>
                </div>
              </div>
              <StatusChip status="model" label="Estimasi 2026" />
            </div>

            <div className="mt-3 flex-1">
              <PreviewIndonesiaMap
                heightClassName="h-[250px] md:h-[280px]"
                valuesByCode={mapData.valuesByCode}
                nameByCode={mapData.nameByCode}
                selectedCode={mapData.selectedCode}
                onSelectProvince={(prov) => {
                  const match = estimasiProvinces.find((p) => p.code === prov.code)
                  if (match) {
                    writeStoredWilayahLabel(match.name)
                    setWilayahLabel(match.name)
                    navigate(eksplorasiProvinsiPath(match.slug))
                  }
                }}
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <BlueLegendBar />
              <Link
                to={
                  wilayah.level === 'nasional'
                    ? eksplorasiPath
                    : eksplorasiProvinsiPath(wilayah.province.slug)
                }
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
              <p className="mt-0.5 text-[11px] text-slate-400">{trendCaption}</p>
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
              <TrendPlot
                series={trendSeries}
                emptyMessage="Data historis belum tersedia"
                xLabel={trendX}
                heightClassName="h-[245px]"
              />
            </div>
          </Card>
        </div>
      </section>

      <section className="space-y-3 pt-1">
        <div>
          <h2 className="text-[17px] font-extrabold text-iq-navy">
            Analisis Akses dan Pemenuhan Kebutuhan KB
          </h2>
          <p className="mt-0.5 text-[11.5px] text-slate-500">
            {wilayah.level === 'nasional'
              ? 'Provinsi'
              : 'Kabupaten/kota'}{' '}
            • Estimasi 2026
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
                  {formatEstimasiPct(hoveredBubble.mcpr)} · UN{' '}
                  {formatEstimasiPct(hoveredBubble.unmet)}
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
                <rect x={padL} y={padT} width={splitX - padL} height={splitY - padT} fill="#e8f0f8" />
                <rect x={splitX} y={padT} width={padL + plotW - splitX} height={splitY - padT} fill="#f8e8e4" />
                <rect x={padL} y={splitY} width={splitX - padL} height={padT + plotH - splitY} fill="#fcf0dc" />
                <rect x={splitX} y={splitY} width={padL + plotW - splitX} height={padT + plotH - splitY} fill="#e0f0e8" />
                <rect x={padL} y={padT} width={plotW} height={plotH} fill="none" stroke="#dbe3ee" strokeWidth="1" />
                {[0, 10, 20, 30, 40].map((v) => {
                  const y = toY(v)
                  return (
                    <g key={v}>
                      <line x1={padL} x2={padL + plotW} y1={y} y2={y} stroke="#cbd5e1" strokeOpacity="0.45" strokeWidth="0.7" />
                      <text x={padL - 7} y={y + 3} textAnchor="end" fontSize="9.5" fill="#64748b">{v}%</text>
                    </g>
                  )
                })}
                {[0, 25, 50, 75, 100].map((v) => {
                  const x = toX(v)
                  return (
                    <g key={v}>
                      <line x1={x} x2={x} y1={padT} y2={padT + plotH} stroke="#cbd5e1" strokeOpacity="0.45" strokeWidth="0.7" />
                      <text x={x} y={padT + plotH + 14} textAnchor="middle" fontSize="9.5" fill="#64748b">{v}%</text>
                    </g>
                  )
                })}
                <line x1={splitX} x2={splitX} y1={padT} y2={padT + plotH} stroke="#64748b" strokeDasharray="4 3" strokeWidth="1" />
                <line x1={padL} x2={padL + plotW} y1={splitY} y2={splitY} stroke="#64748b" strokeDasharray="4 3" strokeWidth="1" />
                {bubbles.map((p) => {
                  const fill = p.ds >= 80 ? '#1f9687' : p.ds >= 70 ? '#e3a53a' : '#d85c5c'
                  return (
                    <circle
                      key={p.name}
                      cx={toX(p.mcpr)}
                      cy={toY(p.unmet)}
                      r={6}
                      fill={fill}
                      fillOpacity="0.86"
                      stroke="#ffffff"
                      strokeWidth="1.2"
                      className="cursor-pointer"
                      onMouseEnter={() => setHoveredBubble(p)}
                      onMouseLeave={() => setHoveredBubble(null)}
                    />
                  )
                })}
                <text x={padL + plotW / 2} y={H - 4} textAnchor="middle" fontSize="10" fontWeight="600" fill="#64748b">mCPR (%)</text>
                <text x={12} y={padT + plotH / 2} textAnchor="middle" fontSize="10" fontWeight="600" fill="#64748b" transform={`rotate(-90 12 ${padT + plotH / 2})`}>Unmet Need (%)</text>
              </svg>
            </div>

            <div className="mt-2 space-y-0.5 text-[10.5px] leading-relaxed text-slate-400">
              <p>
                Batas acuan wilayah terpilih: mCPR {formatEstimasiPct(splitMcpr)} |
                Unmet Need {formatEstimasiPct(splitUnmet)}
              </p>
              <p>Merah: DS di bawah 70% • Kuning: 70–80% • Teal: 80% ke atas</p>
            </div>
          </Card>

          <Card className="flex flex-col justify-between">
            <div>
              <h3 className="text-[14px] font-bold text-iq-navy">
                Perbandingan Antarwilayah
              </h3>
              <p className="mt-0.5 text-[11px] text-slate-400">
                {wilayah.level === 'nasional'
                  ? 'Pilih satu indikator untuk membandingkan semua provinsi'
                  : `Pilih satu indikator untuk membandingkan kabupaten/kota di ${wilayah.province.name}`}
              </p>

              <div
                className="mt-3 flex flex-wrap gap-1.5"
                role="tablist"
                aria-label="Indikator perbandingan antarwilayah"
              >
                {COMPARISON_INDICATORS.map((item) => {
                  const active = item.slug === comparisonSlug
                  return (
                    <button
                      key={item.slug}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setComparisonSlug(item.slug)}
                      className={`rounded-[8px] border px-2.5 py-1 text-[11.5px] font-semibold transition ${
                        active
                          ? 'border-iq-blue bg-iq-blue-soft text-iq-navy'
                          : 'border-iq-line bg-white text-slate-500 hover:border-iq-blue/50 hover:text-iq-navy'
                      }`}
                    >
                      {item.label}
                    </button>
                  )
                })}
              </div>

              <div
                className="mt-3 flex flex-wrap gap-1.5"
                role="group"
                aria-label="Urutkan perbandingan antarwilayah"
              >
                {COMPARISON_SORTS.map((item) => {
                  const active = item.id === comparisonSort
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setComparisonSort(item.id)}
                      className={`rounded-[8px] border px-2.5 py-1 text-[11px] font-semibold transition ${
                        active
                          ? 'border-iq-navy bg-iq-navy text-white'
                          : 'border-iq-line bg-white text-slate-500 hover:border-iq-blue/50 hover:text-iq-navy'
                      }`}
                    >
                      {item.label}
                    </button>
                  )
                })}
              </div>

              <div className="relative mt-4">
                <div
                  ref={comparisonListRef}
                  className="relative max-h-[360px] overflow-y-auto overscroll-contain pr-1"
                  role="list"
                  aria-label={`Perbandingan ${comparisonIndicator.label}`}
                >
                  <div className="pointer-events-none absolute inset-x-0 inset-y-0 pr-[48px]">
                    <div className="absolute inset-y-0 left-0 border-l border-dashed border-slate-200" />
                    <div className="absolute inset-y-0 left-1/2 border-l border-dashed border-slate-200" />
                    <div className="absolute inset-y-0 right-0 border-l border-dashed border-slate-200" />
                  </div>

                  <div className="relative space-y-3.5 py-1">
                    {comparison.map((row) => {
                      const width = Math.min(Math.max(row.value ?? 0, 0), 100)
                      return (
                        <div key={row.key} className="space-y-1" role="listitem">
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-[12px] leading-snug font-semibold text-iq-navy">
                              {row.name}
                            </span>
                            <span className="shrink-0 text-[11.5px] font-bold tabular-nums text-iq-navy">
                              {formatEstimasiPct(row.value)}
                            </span>
                          </div>
                          <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                            <div
                              className={`h-full rounded-full ${comparisonIndicator.barClass}`}
                              style={{ width: `${width}%` }}
                            />
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div className="mt-2 flex justify-between pr-[48px] text-[10px] font-medium tabular-nums text-slate-400">
                  <span>0%</span>
                  <span>50%</span>
                  <span>100%</span>
                </div>
              </div>
            </div>

            <div className="mt-5 border-t border-iq-line/70 pt-3">
              <p className="text-[10.5px] text-slate-400">
                {comparisonScope} · {comparisonIndicator.label} · urutan{' '}
                {comparisonSortLabel.toLowerCase()} · estimasi 2026.
              </p>
            </div>
          </Card>
        </div>
      </section>

      <PreviewModal
        open={modal}
        onClose={() => setModal(null)}
        selectedPeriode={periode}
        onSelectPeriode={setPeriode}
        selectedWilayah={wilayah.label}
        onSelectWilayah={(value) => {
          const next = parseWilayahLabel(value)
          const label =
            next.level === 'kabupaten'
              ? `${next.label}, ${next.province.name}`
              : next.label
          writeStoredWilayahLabel(label)
          setWilayahLabel(label)
        }}
        indicatorSlug={activeMapInd.slug}
      />
    </PreviewShell>
  )
}
