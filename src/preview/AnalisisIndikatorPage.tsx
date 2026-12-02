import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  nationalIndicators,
  simulatedProvinces,
  wilayahIndicators,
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

export function AnalisisIndikatorPage() {
  const [searchParams] = useSearchParams()
  const slugParam = searchParams.get('indikator')

  const initialIndicator =
    wilayahIndicators.find((i) => i.slug === slugParam)?.label ??
    wilayahIndicators[0].label

  const [selectedInd, setSelectedInd] = useState(initialIndicator)
  const [periode, setPeriode] = useState('PK25')
  const [wilayah, setWilayah] = useState('Nasional')
  const [modal, setModal] = useState<PreviewModalKind>(null)

  const currentWilayahInd =
    wilayahIndicators.find(
      (i) => i.label.toLowerCase() === selectedInd.toLowerCase()
    ) ?? wilayahIndicators[0]

  const matchingNational = nationalIndicators.find(
    (n) => n.slug === currentWilayahInd.slug
  )

  const { valuesByCode, nameByCode } = useMemo(() => {
    const vals: Record<number, number> = {}
    const names: Record<number, string> = {}
    for (const p of simulatedProvinces) {
      vals[p.code] = p.demandSatisfied
      names[p.code] = p.name
    }
    return { valuesByCode: vals, nameByCode: names }
  }, [])

  const kpiCards = [
    {
      label: 'Nilai rutin SIGA',
      value: '—',
      sub: 'Pelaporan fasilitas kesehatan belum terhubung',
      status: 'belum' as const,
      statusLabel: 'Belum tersedia',
    },
    {
      label: 'Estimasi terkoreksi',
      value: '—',
      sub: 'Penyesuaian kelengkapan pelaporan',
      status: 'belum' as const,
      statusLabel: 'Belum tersedia',
    },
    {
      label: 'Estimasi model',
      value: '—',
      sub: 'Pemodelan statistik SAE / Bayesian',
      status: 'belum' as const,
      statusLabel: 'Belum tersedia',
    },
    {
      label: 'Tolok ukur PK25',
      value: currentWilayahInd.pk25,
      sub: 'Referensi nasional Pendataan Keluarga 2025',
      status: matchingNational?.status ?? ('referensi' as const),
      statusLabel: matchingNational?.statusLabel ?? 'Referensi PK25',
    },
  ]

  const topRanking = useMemo(
    () =>
      [...simulatedProvinces]
        .sort((a, b) => b.demandSatisfied - a.demandSatisfied)
        .slice(0, 8),
    []
  )

  return (
    <PreviewShell>
      {/* Header matching figma-analisis-indikator-1-top */}
      <div>
        <SectionEyebrow>Analisis mendalam</SectionEyebrow>
        <h1 className="mt-1 text-[25px] leading-tight font-extrabold tracking-tight text-iq-navy">
          Analisis Indikator
        </h1>
        <p className="mt-1 text-[12.5px] text-slate-500">
          Perbandingan nilai rutin SIGA, estimasi model, tren historis, dan
          sebaran antarwilayah untuk satu indikator terpilih.
        </p>
      </div>

      {/* Filter Bar */}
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
            value={wilayah}
            onClick={() => setModal('wilayah')}
          />
        </div>
      </Card>

      {/* 4 Comparison KPI Cards */}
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

      {/* Trend + Spatial Distribution Row */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.1fr_1.35fr]">
        <Card className="flex flex-col">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-[14.5px] font-bold text-iq-navy">
                Tren historis indikator
              </h2>
              <p className="mt-0.5 text-[11.5px] text-slate-400">
                {currentWilayahInd.label} • SIGA rutin vs estimasi model vs PK25
              </p>
            </div>
            <StatusChip status="belum" label="Belum tersedia" />
          </div>

          <div className="mt-4 flex-1">
            <EmptyTrendPlot
              message="Rangkaian waktu historis belum tersedia"
              xLabel="Periode observasi sebanding"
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
                Peta ilustratif tingkat provinsi • {currentWilayahInd.label}
              </p>
            </div>
            <StatusChip status="simulasi-amber" label="Simulasi" />
          </div>

          <div className="mt-3 flex-1">
            <PreviewIndonesiaMap
              heightClassName="h-[240px]"
              valuesByCode={valuesByCode}
              nameByCode={nameByCode}
            />
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <BlueLegendBar />
            <Link
              to="/preview/eksplorasi"
              className="text-[11.5px] font-semibold text-iq-blue hover:underline"
            >
              Eksplorasi penuh →
            </Link>
          </div>
        </Card>
      </div>

      {/* Bottom Row matching figma-analisis-indikator-2-bottom: Coverage + Ranking + Methodology */}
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
              <span className="text-[24px] font-extrabold text-slate-300 tabular-nums">
                — / 514
              </span>
              <span className="text-[11.5px] font-semibold text-slate-400">
                kabupaten/kota
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-iq-bg">
              <div className="h-full w-0 rounded-full bg-iq-blue" />
            </div>
            <p className="mt-2.5 text-[11.5px] leading-relaxed text-slate-500">
              Audit kelengkapan pelaporan SIGA dan rentang ketidakpastian model
              akan ditampilkan setelah integrasi pipeline pemodelan selesai.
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
                  PK25 • SIGA • Estimasi model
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
                Urutan provinsi berdasarkan nilai simulasi • bukan statistik
                resmi
              </p>
            </div>
            <StatusChip status="simulasi-amber" label="Simulasi" />
          </div>

          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-[12px]">
              <thead>
                <tr className="border-b border-iq-line text-[10.5px] font-bold tracking-[0.06em] text-slate-400 uppercase">
                  <th className="py-2 pr-3">#</th>
                  <th className="py-2 pr-3">Provinsi</th>
                  <th className="py-2 pr-3 text-right">Demand Satisfied</th>
                  <th className="py-2 pr-3 text-right">mCPR</th>
                  <th className="py-2 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-iq-line/60">
                {topRanking.map((p, idx) => (
                  <tr key={p.code} className="hover:bg-iq-bg/60">
                    <td className="py-2.5 pr-3 font-bold text-slate-400 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </td>
                    <td className="py-2.5 pr-3 font-semibold text-iq-navy">
                      {p.name}
                    </td>
                    <td className="py-2.5 pr-3 text-right font-bold text-iq-navy tabular-nums">
                      {p.demandSatisfied.toFixed(1).replace('.', ',')}%
                    </td>
                    <td className="py-2.5 pr-3 text-right text-slate-600 tabular-nums">
                      {p.mcpr.toFixed(1).replace('.', ',')}%
                    </td>
                    <td className="py-2.5 text-right">
                      <Link
                        to="/preview/profil"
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
        selectedWilayah={wilayah}
        onSelectWilayah={setWilayah}
      />
    </PreviewShell>
  )
}
