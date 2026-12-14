import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  estimasiKabupaten,
  formatEstimasiPct,
  indicatorBySlug,
  kabupatenInProvince,
  mapValuesForIndicator,
  parseWilayahLabel,
  rankedRegions,
  statusChipFor,
  trendForIndicator,
  valueForWilayah,
} from '../data/estimasi2026'
import {
  readStoredWilayahLabel,
  wilayahIndicators,
  writeStoredWilayahLabel,
} from './previewData'
import { BlueLegendBar, PreviewIndonesiaMap } from './PreviewIndonesiaMap'
import { PreviewModal, type PreviewModalKind } from './PreviewModals'
import { PreviewShell } from './PreviewShell'
import { eksplorasiPath, eksplorasiProvinsiPath, profilPath } from './paths'
import { TrendPlot } from './TrendPlot'
import {
  Card,
  FilterDropdown,
  SectionEyebrow,
  StatusChip,
} from './ui'

export function AnalisisIndikatorPage() {
  const [searchParams] = useSearchParams()
  const slugParam = searchParams.get('indikator')

  const initialIndicator =
    wilayahIndicators.find((i) => i.slug === slugParam)?.label ??
    wilayahIndicators[0].label

  const [selectedInd, setSelectedInd] = useState(initialIndicator)
  const [periode, setPeriode] = useState('Estimasi 2026')
  const [wilayahLabel, setWilayahLabel] = useState(readStoredWilayahLabel)
  const [modal, setModal] = useState<PreviewModalKind>(null)

  const currentWilayahInd =
    wilayahIndicators.find(
      (i) => i.label.toLowerCase() === selectedInd.toLowerCase(),
    ) ?? wilayahIndicators[0]

  const indicator = indicatorBySlug(currentWilayahInd.slug)
  const wilayah = parseWilayahLabel(wilayahLabel)
  const estimasiValue = valueForWilayah(indicator.slug, wilayah)
  const pkValue =
    wilayah.level === 'nasional'
      ? indicator.national.pk['2025']
      : wilayah.level === 'provinsi'
        ? wilayah.province.pk2025[indicator.slug]
        : wilayah.kabupaten.pk2025[indicator.slug]
  const displayValue = periode === 'PK 2025' ? pkValue : estimasiValue
  const chip = statusChipFor(indicator, displayValue ?? null)
  const mapData = mapValuesForIndicator(indicator.slug, wilayah)
  const trend = trendForIndicator(indicator.slug, wilayah)

  const ranking = useMemo(
    () => rankedRegions(indicator.slug, wilayah).slice(0, 8),
    [indicator.slug, wilayah],
  )

  const coverageUniverse =
    wilayah.level === 'nasional' ? estimasiKabupaten : kabupatenInProvince(wilayah.province.slug)
  const covered = coverageUniverse.filter(
    (kab) => kab.nilai2026[indicator.slug] != null,
  ).length
  const coveragePct = coverageUniverse.length
    ? (covered / coverageUniverse.length) * 100
    : 0

  const kpiCards = [
    {
      label: 'Estimasi 2026',
      value: formatEstimasiPct(estimasiValue),
      sub: `${indicator.caption} · ${wilayah.label}`,
      status: statusChipFor(indicator, estimasiValue).status,
      statusLabel: statusChipFor(indicator, estimasiValue).label,
    },
    {
      label: 'Tolok ukur PK25',
      value: formatEstimasiPct(pkValue ?? null),
      sub:
        wilayah.level === 'nasional'
          ? 'Referensi nasional Pendataan Keluarga 2025'
          : 'Nilai PK 2025 pada wilayah terpilih',
      status: pkValue == null ? ('belum' as const) : ('referensi' as const),
      statusLabel: pkValue == null ? 'Data belum tersedia' : 'Referensi PK25',
    },
    {
      label: 'Nilai ditampilkan',
      value: formatEstimasiPct(displayValue ?? null),
      sub: periode,
      status: chip.status,
      statusLabel: chip.label,
    },
    {
      label: 'Cakupan estimasi kab/kota',
      value: `${covered}`,
      sub: `${coverageUniverse.length} kabupaten/kota pada lingkup terpilih`,
      status: covered ? ('model' as const) : ('belum' as const),
      statusLabel: covered ? 'Estimasi tersedia' : 'Data belum tersedia',
    },
  ]

  return (
    <PreviewShell>
      <div>
        <SectionEyebrow>Analisis mendalam</SectionEyebrow>
        <h1 className="mt-1 text-[25px] leading-tight font-extrabold tracking-tight text-iq-navy">
          Analisis Indikator
        </h1>
        <p className="mt-1 text-[12.5px] text-slate-500">
          Estimasi 2026, tolok ukur PK25, tren historis, dan sebaran antarwilayah
          untuk satu indikator terpilih.
        </p>
      </div>

      <Card className="p-4!">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <FilterDropdown
            label="Indikator terpilih"
            value={selectedInd}
            onClick={() => setModal('indikator')}
          />
          <FilterDropdown
            label="Periode observasi"
            value={periode}
            onClick={() => setModal('periode')}
          />
          <FilterDropdown
            label="Wilayah"
            value={wilayah.label}
            onClick={() => setModal('wilayah')}
          />
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {kpiCards.map((k) => (
          <Card key={k.label} className="flex flex-col justify-between p-4!">
            <div>
              <p className="text-[11.5px] font-semibold text-slate-500">
                {k.label}
              </p>
              <p
                className={`mt-2 text-[22px] leading-none font-extrabold tabular-nums ${
                  k.value === '—' ? 'text-slate-300' : 'text-iq-navy'
                }`}
              >
                {k.value}
              </p>
              <p className="mt-2 text-[11px] leading-snug text-slate-400">
                {k.sub}
              </p>
            </div>
            <div className="mt-3 pt-1">
              <StatusChip status={k.status} label={k.statusLabel} />
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.1fr_1.35fr]">
        <Card className="flex flex-col">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-[14.5px] font-bold text-iq-navy">
                Tren historis indikator
              </h2>
              <p className="mt-0.5 text-[11.5px] text-slate-400">{trend.caption}</p>
            </div>
            <StatusChip
              status={trend.points.length >= 2 ? 'model' : 'belum'}
              label={
                trend.grain === 'window'
                  ? 'Jendela observasi'
                  : trend.points.length >= 2
                    ? 'Seri tahunan'
                    : 'Belum tersedia'
              }
            />
          </div>

          <div className="mt-4 flex-1">
            <TrendPlot
              series={[
                {
                  key: indicator.slug,
                  label: indicator.label,
                  points: trend.points,
                },
              ]}
              emptyMessage="Rangkaian waktu historis belum tersedia"
              xLabel={trend.grain === 'window' ? 'Jendela observasi' : 'Tahun'}
              heightClassName="h-[245px]"
            />
          </div>
        </Card>

        <Card className="flex flex-col">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-[14.5px] font-bold text-iq-navy">
                Sebaran geografis
              </h2>
              <p className="mt-0.5 text-[11.5px] text-slate-400">
                Choropleth provinsi • {currentWilayahInd.label}
              </p>
            </div>
            <StatusChip status="model" label="Estimasi 2026" />
          </div>

          <div className="mt-3 flex-1">
            <PreviewIndonesiaMap
              heightClassName="h-[240px]"
              valuesByCode={mapData.valuesByCode}
              nameByCode={mapData.nameByCode}
              selectedCode={mapData.selectedCode}
            />
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <BlueLegendBar />
            <Link
              to={
                wilayah.level === 'nasional'
                  ? eksplorasiPath
                  : eksplorasiProvinsiPath(wilayah.province.slug)
              }
              className="text-[11.5px] font-semibold text-iq-blue hover:underline"
            >
              Eksplorasi penuh →
            </Link>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_1.45fr]">
        <div className="space-y-4">
          <Card>
            <h2 className="text-[14.5px] font-bold text-iq-navy">
              Cakupan &amp; kualitas data
            </h2>
            <p className="mt-0.5 text-[11.5px] text-slate-400">
              Kelengkapan kabupaten/kota untuk indikator terpilih
            </p>

            <div className="mt-4 flex items-baseline justify-between">
              <span className="text-[24px] font-extrabold text-iq-navy tabular-nums">
                {covered} / {coverageUniverse.length}
              </span>
              <span className="text-[11.5px] font-semibold text-slate-400">
                kabupaten/kota
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-iq-bg">
              <div
                className="h-full rounded-full bg-iq-blue"
                style={{ width: `${coveragePct}%` }}
              />
            </div>
            <p className="mt-2.5 text-[11.5px] leading-relaxed text-slate-500">
              Kabupaten/kota tanpa nilai estimasi 2026 ditampilkan sebagai data
              belum tersedia.
            </p>
          </Card>

          <Card>
            <h2 className="text-[14.5px] font-bold text-iq-navy">
              Metodologi &amp; sumber data
            </h2>
            <dl className="mt-3 space-y-2.5 text-[12px]">
              <div className="flex justify-between gap-3 border-b border-iq-line/70 pb-2">
                <dt className="text-slate-500">Definisi indikator</dt>
                <dd className="text-right font-semibold text-iq-navy">
                  {currentWilayahInd.label}
                </dd>
              </div>
              <div className="flex justify-between gap-3 border-b border-iq-line/70 pb-2">
                <dt className="text-slate-500">Ringkasan</dt>
                <dd className="max-w-[230px] text-right text-[11.5px] text-slate-600">
                  {currentWilayahInd.blurb}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-slate-500">Sumber rujukan</dt>
                <dd className="text-right font-semibold text-iq-navy">
                  {indicator.caption}
                </dd>
              </div>
            </dl>
          </Card>
        </div>

        <Card>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-[14.5px] font-bold text-iq-navy">
                Peringkat wilayah
              </h2>
              <p className="mt-0.5 text-[11.5px] text-slate-400">
                {wilayah.level === 'nasional'
                  ? 'Urutan provinsi berdasarkan estimasi 2026'
                  : `Kabupaten/kota di ${wilayah.province.name}`}
              </p>
            </div>
            <StatusChip status="model" label="Estimasi 2026" />
          </div>

          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-[12px]">
              <thead>
                <tr className="border-b border-iq-line text-[10.5px] font-bold tracking-[0.06em] text-slate-400 uppercase">
                  <th className="py-2 pr-3">#</th>
                  <th className="py-2 pr-3">Wilayah</th>
                  <th className="py-2 pr-3 text-right">{indicator.label}</th>
                  <th className="py-2 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-iq-line/60">
                {ranking.map((row, idx) => (
                  <tr key={row.key} className="hover:bg-iq-bg/60">
                    <td className="py-2.5 pr-3 font-bold text-slate-400 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </td>
                    <td className="py-2.5 pr-3 font-semibold text-iq-navy">
                      {row.name}
                    </td>
                    <td className="py-2.5 pr-3 text-right font-bold text-iq-navy tabular-nums">
                      {formatEstimasiPct(row.value)}
                    </td>
                    <td className="py-2.5 text-right">
                      <Link
                        to={row.href ?? profilPath}
                        className="font-semibold text-iq-blue hover:underline"
                      >
                        Profil →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <PreviewModal
        open={modal}
        onClose={() => setModal(null)}
        selectedIndicator={selectedInd}
        onSelectIndicator={setSelectedInd}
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
        indicatorSlug={indicator.slug}
      />
    </PreviewShell>
  )
}
