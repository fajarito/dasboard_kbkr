import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  kabListJabar,
  simulatedProvinces,
  wilayahIndicators,
} from './previewData'
import { BlueLegendBar, PreviewIndonesiaMap } from './PreviewIndonesiaMap'
import { PreviewModal, type PreviewModalKind } from './PreviewModals'
import { PreviewShell } from './PreviewShell'
import {
  Card,
  FilterDropdown,
  SectionEyebrow,
  StatusChip,
} from './ui'

type EksplorasiProps = {
  initialScope?: 'nasional' | 'jawa-barat'
}

export function EksplorasiGeografisPage({
  initialScope = 'nasional',
}: EksplorasiProps) {
  const [scope, setScope] = useState<'nasional' | 'jawa-barat'>(initialScope)
  const [selectedInd, setSelectedInd] = useState(wilayahIndicators[0].label)
  const [periode, setPeriode] = useState('PK25')
  const [sumber, setSumber] = useState('Semua sumber')
  const [modal, setModal] = useState<PreviewModalKind>(null)

  const [search, setSearch] = useState('')
  const [sortDesc, setSortDesc] = useState(true)
  const [selectedCode, setSelectedCode] = useState(32)
  const [selectedKab, setSelectedKab] = useState('Kabupaten Bogor')

  const isJabar = scope === 'jawa-barat'

  const { valuesByCode, nameByCode } = useMemo(() => {
    const vals: Record<number, number> = {}
    const names: Record<number, string> = {}
    for (const p of simulatedProvinces) {
      vals[p.code] = p.demandSatisfied
      names[p.code] = p.name
    }
    return { valuesByCode: vals, nameByCode: names }
  }, [])

  const filteredProvinces = useMemo(() => {
    const q = search.trim().toLowerCase()
    const list = q
      ? simulatedProvinces.filter((p) => p.name.toLowerCase().includes(q))
      : [...simulatedProvinces]
    list.sort((a, b) =>
      sortDesc
        ? b.demandSatisfied - a.demandSatisfied
        : a.demandSatisfied - b.demandSatisfied
    )
    return list
  }, [search, sortDesc])

  const filteredKab = useMemo(() => {
    const q = search.trim().toLowerCase()
    return q
      ? kabListJabar.filter((k) => k.toLowerCase().includes(q))
      : kabListJabar
  }, [search])

  const activeProvince =
    simulatedProvinces.find((p) => p.code === selectedCode) ??
    simulatedProvinces.find((p) => p.code === 32)!

  return (
    <PreviewShell>
      {/* Header matching figma-eksplorasi-geografis-1-top */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <SectionEyebrow>Navigasi spasial</SectionEyebrow>
          <h1 className="mt-1 text-[25px] leading-tight font-extrabold tracking-tight text-iq-navy">
            Eksplorasi Geografis
          </h1>
          <p className="mt-1 text-[12.5px] text-slate-500">
            Jelajahi sebaran spasial indikator dari tingkat nasional hingga
            kabupaten/kota.
          </p>
        </div>

        <div className="inline-flex rounded-[9px] border border-iq-line bg-white p-1 text-[11.5px] font-semibold">
          <button
            type="button"
            onClick={() => setScope('nasional')}
            className={`rounded-[7px] px-3 py-1.5 transition ${
              !isJabar
                ? 'bg-iq-navy text-white'
                : 'text-slate-600 hover:text-iq-navy'
            }`}
          >
            Nasional (38 prov)
          </button>
          <button
            type="button"
            onClick={() => setScope('jawa-barat')}
            className={`rounded-[7px] px-3 py-1.5 transition ${
              isJabar
                ? 'bg-iq-navy text-white'
                : 'text-slate-600 hover:text-iq-navy'
            }`}
          >
            Jawa Barat (27 kab/kota)
          </button>
        </div>
      </div>

      {/* Filter bar */}
      <Card className="p-4!">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <FilterDropdown
            label="Indikator"
            value={selectedInd}
            onClick={() => setModal('indikator')}
          />
          <FilterDropdown
            label="Periode"
            value={periode}
            onClick={() => setModal('periode')}
          />
          <FilterDropdown
            label="Sumber data"
            value={sumber}
            onClick={() => setModal('sumber')}
          />
        </div>
      </Card>

      {/* Main Map + Right Region Panel */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.55fr_1fr]">
        <Card className="flex flex-col">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <p className="text-[11px] font-medium text-slate-400">
                <button
                  type="button"
                  onClick={() => setScope('nasional')}
                  className="hover:text-iq-blue hover:underline"
                >
                  Indonesia
                </button>
                {isJabar ? (
                  <>
                    <span className="mx-1.5 text-slate-300">›</span>
                    <span className="font-semibold text-iq-navy">
                      Jawa Barat
                    </span>
                  </>
                ) : null}
              </p>
              <h2 className="mt-1 text-[16px] font-bold text-iq-navy">
                {selectedInd} — {isJabar ? 'Jawa Barat' : 'Indonesia'}
              </h2>
              <p className="mt-0.5 text-[11.5px] text-slate-500">
                {isJabar
                  ? 'Batas kabupaten/kota belum tersedia — lihat daftar 27 kabupaten/kota di kanan'
                  : 'Peta ilustratif • bukan statistik resmi wilayah • Klik provinsi untuk memilih'}
              </p>
            </div>
            <StatusChip
              status={isJabar ? 'belum' : 'simulasi-amber'}
              label={isJabar ? 'Batas belum tersedia' : 'Simulasi'}
            />
          </div>

          <div className="mt-3.5 flex-1">
            {isJabar ? (
              <div className="flex h-[350px] flex-col items-center justify-center rounded-[10px] border border-dashed border-iq-line bg-iq-bg/80 p-6 text-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[18px] text-slate-400 shadow-xs">
                  🗺
                </div>
                <p className="mt-3 text-[13.5px] font-bold text-iq-navy">
                  Batas kabupaten/kota belum tersedia
                </p>
                <p className="mt-1 max-w-md text-[12px] text-slate-500">
                  Peta choropleth tingkat kabupaten/kota Provinsi Jawa Barat
                  akan tampil setelah geometri batas administrasi dan data
                  estimasi kabupaten/kota tersedia.
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => setScope('nasional')}
                    className="rounded-[8px] border border-iq-line bg-white px-3.5 py-1.5 text-[12px] font-semibold text-iq-navy hover:bg-iq-bg"
                  >
                    ← Kembali ke peta nasional
                  </button>
                  <Link
                    to="/preview/profil/bogor"
                    className="rounded-[8px] bg-iq-navy px-3.5 py-1.5 text-[12px] font-semibold text-white hover:bg-iq-navy-active"
                  >
                    Buka profil Kabupaten Bogor →
                  </Link>
                </div>
              </div>
            ) : (
              <PreviewIndonesiaMap
                heightClassName="h-[350px]"
                valuesByCode={valuesByCode}
                nameByCode={nameByCode}
                selectedCode={selectedCode}
                showZoomButtons
                onSelectProvince={(prov) => setSelectedCode(prov.code)}
              />
            )}
          </div>

          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-iq-line/70 pt-3">
            <BlueLegendBar />
            <div className="flex items-center gap-3 text-[11.5px]">
              {!isJabar ? (
                <button
                  type="button"
                  onClick={() => setScope('jawa-barat')}
                  className="font-semibold text-iq-blue hover:underline"
                >
                  Masuk ke Jawa Barat (27 kab/kota) →
                </button>
              ) : null}
            </div>
          </div>
        </Card>

        {/* Right List Panel (38 provinsi or 27 kabupaten/kota) */}
        <Card className="flex flex-col">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-[14.5px] font-bold text-iq-navy">
                {isJabar ? 'Daftar kabupaten/kota' : 'Daftar provinsi'}
              </h2>
              <p className="mt-0.5 text-[11px] text-slate-400">
                {isJabar
                  ? '27 kabupaten/kota • Jawa Barat'
                  : '38 provinsi • nilai simulasi'}
              </p>
            </div>
            {!isJabar ? (
              <button
                type="button"
                onClick={() => setSortDesc((s) => !s)}
                className="rounded-[7px] border border-iq-line bg-iq-bg px-2.5 py-1 text-[11px] font-semibold text-iq-navy hover:border-iq-blue/40"
              >
                {sortDesc ? 'Tertinggi ↓' : 'Terendah ↑'}
              </button>
            ) : null}
          </div>

          <div className="mt-3">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                isJabar ? 'Cari kabupaten/kota...' : 'Cari provinsi...'
              }
              className="w-full rounded-[8px] border border-iq-line bg-iq-bg px-3 py-2 text-[12px] text-iq-navy placeholder:text-slate-400 focus:border-iq-blue focus:bg-white focus:outline-none"
            />
          </div>

          <div className="mt-3 max-h-[340px] flex-1 space-y-1 overflow-y-auto pr-1">
            {isJabar
              ? filteredKab.map((kab) => {
                  const active = kab === selectedKab
                  return (
                    <button
                      key={kab}
                      type="button"
                      onClick={() => setSelectedKab(kab)}
                      className={`flex w-full items-center justify-between rounded-[8px] px-3 py-2 text-left text-[12px] transition ${
                        active
                          ? 'border border-iq-blue/35 bg-iq-blue-soft font-bold text-iq-navy'
                          : 'border border-transparent hover:bg-iq-bg'
                      }`}
                    >
                      <span className="truncate">{kab}</span>
                      <span className="shrink-0 text-[11px] text-slate-400">
                        Belum tersedia
                      </span>
                    </button>
                  )
                })
              : filteredProvinces.map((prov) => {
                  const active = prov.code === selectedCode
                  return (
                    <button
                      key={prov.code}
                      type="button"
                      onClick={() => setSelectedCode(prov.code)}
                      className={`flex w-full items-center justify-between rounded-[8px] px-3 py-2 text-left text-[12px] transition ${
                        active
                          ? 'border border-iq-teal/40 bg-iq-teal/10 font-bold text-iq-navy'
                          : 'border border-transparent hover:bg-iq-bg'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <span
                          className={`h-2 w-2 shrink-0 rounded-full ${
                            active ? 'bg-iq-teal' : 'bg-iq-blue/50'
                          }`}
                        />
                        <span className="truncate">{prov.name}</span>
                      </span>
                      <span className="shrink-0 font-bold tabular-nums text-iq-navy">
                        {prov.demandSatisfied.toFixed(1).replace('.', ',')}%
                      </span>
                    </button>
                  )
                })}
          </div>

          <div className="mt-3 flex items-center justify-between gap-2 border-t border-iq-line/70 pt-3">
            <div className="min-w-0">
              <p className="text-[10px] font-bold tracking-[0.08em] text-slate-400 uppercase">
                Wilayah terpilih
              </p>
              <p className="truncate text-[12.5px] font-bold text-iq-navy">
                {isJabar ? selectedKab : activeProvince.name}
              </p>
            </div>
            <Link
              to={isJabar ? '/preview/profil/bogor' : '/preview/profil'}
              className="shrink-0 rounded-[8px] bg-iq-navy px-3 py-1.5 text-[11.5px] font-semibold text-white transition hover:bg-iq-navy-active"
            >
              Lihat profil →
            </Link>
          </div>
        </Card>
      </div>

      {/* Bottom Summary Strip matching figma-eksplorasi-geografis-2-bottom */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <Card className="p-4!">
          <p className="text-[11px] font-semibold text-slate-500">
            Cakupan spasial
          </p>
          <p className="mt-1.5 text-[21px] font-extrabold text-iq-navy">
            {isJabar ? '27 kab/kota' : '38 provinsi'}
          </p>
          <p className="mt-1 text-[11px] text-slate-400">
            {isJabar
              ? 'Provinsi Jawa Barat • referensi BPS'
              : 'Seluruh wilayah administratif Indonesia'}
          </p>
        </Card>
        <Card className="p-4!">
          <p className="text-[11px] font-semibold text-slate-500">
            Status estimasi wilayah
          </p>
          <p className="mt-1.5 text-[21px] font-extrabold text-iq-navy">
            {isJabar ? 'Belum tersedia' : 'Simulasi'}
          </p>
          <p className="mt-1 text-[11px] text-slate-400">
            {isJabar
              ? 'Menunggu output pemodelan kabupaten/kota'
              : 'Data ilustrasi untuk validasi antarmuka peta'}
          </p>
        </Card>
        <Card className="p-4!">
          <p className="text-[11px] font-semibold text-slate-500">
            Referensi nasional PK25
          </p>
          <p className="mt-1.5 text-[21px] font-extrabold text-iq-navy tabular-nums">
            80,42%
          </p>
          <p className="mt-1 text-[11px] text-slate-400">
            Satisfied Demand • tingkat nasional
          </p>
        </Card>
      </div>

      <PreviewModal
        open={modal}
        onClose={() => setModal(null)}
        selectedIndicator={selectedInd}
        onSelectIndicator={setSelectedInd}
        selectedPeriode={periode}
        onSelectPeriode={setPeriode}
        selectedSumber={sumber}
        onSelectSumber={setSumber}
      />
    </PreviewShell>
  )
}
