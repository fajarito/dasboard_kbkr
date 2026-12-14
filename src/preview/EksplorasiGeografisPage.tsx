import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  displayKabName,
  estimasiKabupaten,
  estimasiProvinces,
  formatEstimasiPct,
  kabupatenInProvince,
  mapValuesForIndicator,
  parseWilayahLabel,
  provinceByWilayahSlug,
} from '../data/estimasi2026'
import {
  readStoredWilayahLabel,
  SUMBER_DATA_MODEL,
  wilayahIndicators,
  writeStoredWilayahLabel,
} from './previewData'
import { BlueLegendBar, PreviewIndonesiaMap } from './PreviewIndonesiaMap'
import { PreviewModal, type PreviewModalKind } from './PreviewModals'
import { PreviewShell } from './PreviewShell'
import {
  eksplorasiPath,
  eksplorasiProvinsiPath,
  profilKabupatenPath,
  profilProvinsiPath,
} from './paths'
import { Card, FilterDropdown, SectionEyebrow, StatusChip } from './ui'

export function EksplorasiGeografisPage() {
  const { provinsiSlug } = useParams()
  const navigate = useNavigate()
  const province = provinsiSlug ? provinceByWilayahSlug(provinsiSlug) : undefined
  const isProvince = Boolean(province)

  useEffect(() => {
    if (provinsiSlug) {
      const current = provinceByWilayahSlug(provinsiSlug)
      if (current) writeStoredWilayahLabel(current.name)
      return
    }
    const stored = parseWilayahLabel(readStoredWilayahLabel())
    if (stored.level !== 'nasional') {
      navigate(eksplorasiProvinsiPath(stored.province.slug), { replace: true })
    }
  }, [provinsiSlug, navigate])

  const [selectedInd, setSelectedInd] = useState(wilayahIndicators[0].label)
  const [periode, setPeriode] = useState(SUMBER_DATA_MODEL)
  const [sumber, setSumber] = useState(SUMBER_DATA_MODEL)
  const [modal, setModal] = useState<PreviewModalKind>(null)
  const [search, setSearch] = useState('')
  const [sortDesc, setSortDesc] = useState(true)
  const [selectedCode, setSelectedCode] = useState(province?.code ?? 32)
  const [selectedKabKode, setSelectedKabKode] = useState<string | null>(null)

  const indicator =
    wilayahIndicators.find(
      (item) => item.label.toLowerCase() === selectedInd.toLowerCase(),
    ) ?? wilayahIndicators[0]

  const wilayah = isProvince && province
    ? { level: 'provinsi' as const, label: province.name, province }
    : { level: 'nasional' as const, label: 'Nasional' as const }

  const mapData = mapValuesForIndicator(indicator.slug, wilayah)
  const kabList = province ? kabupatenInProvince(province.slug) : []

  const filteredProvinces = useMemo(() => {
    const q = search.trim().toLowerCase()
    const list = q
      ? estimasiProvinces.filter((p) => p.name.toLowerCase().includes(q))
      : [...estimasiProvinces]
    list.sort((a, b) => {
      const av = a.nilai2026[indicator.slug]
      const bv = b.nilai2026[indicator.slug]
      if (av == null && bv == null) return a.name.localeCompare(b.name)
      if (av == null) return 1
      if (bv == null) return -1
      return sortDesc ? bv - av : av - bv
    })
    return list
  }, [search, sortDesc, indicator.slug])

  const filteredKab = useMemo(() => {
    const q = search.trim().toLowerCase()
    const list = q
      ? kabList.filter((kab) => displayKabName(kab).toLowerCase().includes(q))
      : [...kabList]
    list.sort((a, b) => {
      const av = a.nilai2026[indicator.slug]
      const bv = b.nilai2026[indicator.slug]
      if (av == null && bv == null) return a.nama.localeCompare(b.nama)
      if (av == null) return 1
      if (bv == null) return -1
      return sortDesc ? bv - av : av - bv
    })
    return list
  }, [kabList, search, sortDesc, indicator.slug])

  const activeProvince =
    estimasiProvinces.find((p) => p.code === selectedCode) ??
    province ??
    estimasiProvinces[0]
  const activeKab =
    kabList.find((kab) => kab.kode === selectedKabKode) ??
    filteredKab[0] ??
    kabList[0]
  const coverage = isProvince
    ? kabList.filter((kab) => kab.nilai2026[indicator.slug] != null).length
    : estimasiProvinces.filter((p) => p.nilai2026[indicator.slug] != null).length

  return (
    <PreviewShell>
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
            onClick={() => {
              writeStoredWilayahLabel('Nasional')
              navigate(eksplorasiPath)
            }}
            className={`rounded-[7px] px-3 py-1.5 transition ${
              !isProvince
                ? 'bg-iq-navy text-white'
                : 'text-slate-600 hover:text-iq-navy'
            }`}
          >
            Nasional (38 prov)
          </button>
          {province ? (
            <button
              type="button"
              className="rounded-[7px] bg-iq-navy px-3 py-1.5 text-white"
            >
              {province.name} ({kabList.length} kab/kota)
            </button>
          ) : null}
        </div>
      </div>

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

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.55fr_1fr]">
        <Card className="flex flex-col">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <p className="text-[11px] font-medium text-slate-400">
                <button
                  type="button"
                  onClick={() => {
                    writeStoredWilayahLabel('Nasional')
                    navigate(eksplorasiPath)
                  }}
                  className="hover:text-iq-blue hover:underline"
                >
                  Indonesia
                </button>
                {province ? (
                  <>
                    <span className="mx-1.5 text-slate-300">›</span>
                    <span className="font-semibold text-iq-navy">
                      {province.name}
                    </span>
                  </>
                ) : null}
              </p>
              <h2 className="mt-1 text-[16px] font-bold text-iq-navy">
                {selectedInd} — {province ? province.name : 'Indonesia'}
              </h2>
              <p className="mt-0.5 text-[11.5px] text-slate-500">
                {isProvince
                  ? 'Batas kabupaten/kota belum tersedia di GeoJSON — daftar kabupaten/kota di kanan memakai estimasi 2026. Peta menampilkan provinsi terpilih.'
                  : `${indicator.caption} · Klik provinsi untuk masuk ke kabupaten/kota`}
              </p>
            </div>
            <StatusChip
              status={isProvince ? 'belum' : 'model'}
              label={isProvince ? 'Batas kab/kota belum tersedia' : 'Estimasi 2026'}
            />
          </div>

          <div className="mt-3.5 flex-1">
            <PreviewIndonesiaMap
              heightClassName="h-[350px]"
              valuesByCode={mapData.valuesByCode}
              nameByCode={mapData.nameByCode}
              selectedCode={isProvince ? (province?.code ?? selectedCode) : null}
              showZoomButtons
              onSelectProvince={(prov) => {
                setSelectedCode(prov.code)
                const match = estimasiProvinces.find((p) => p.code === prov.code)
                if (match) {
                  writeStoredWilayahLabel(match.name)
                  navigate(eksplorasiProvinsiPath(match.slug))
                }
              }}
            />
          </div>

          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-iq-line/70 pt-3">
            <BlueLegendBar />
            {province ? (
              <Link
                to={profilProvinsiPath(province.slug)}
                className="text-[11.5px] font-semibold text-iq-blue hover:underline"
              >
                Buka profil {province.name} →
              </Link>
            ) : null}
          </div>
        </Card>

        <Card className="flex flex-col">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-[14.5px] font-bold text-iq-navy">
                {isProvince ? 'Daftar kabupaten/kota' : 'Daftar provinsi'}
              </h2>
              <p className="mt-0.5 text-[11px] text-slate-400">
                {isProvince
                  ? `${kabList.length} kabupaten/kota • ${province?.name}`
                  : '38 provinsi • estimasi 2026'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSortDesc((s) => !s)}
              className="rounded-[7px] border border-iq-line bg-iq-bg px-2.5 py-1 text-[11px] font-semibold text-iq-navy hover:border-iq-blue/40"
            >
              {sortDesc ? 'Tertinggi ↓' : 'Terendah ↑'}
            </button>
          </div>

          <div className="mt-3">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                isProvince ? 'Cari kabupaten/kota...' : 'Cari provinsi...'
              }
              className="w-full rounded-[8px] border border-iq-line bg-iq-bg px-3 py-2 text-[12px] text-iq-navy placeholder:text-slate-400 focus:border-iq-blue focus:bg-white focus:outline-none"
            />
          </div>

          <div className="mt-3 max-h-[340px] flex-1 space-y-1 overflow-y-auto pr-1">
            {isProvince
              ? filteredKab.map((kab) => {
                  const active = kab.kode === (selectedKabKode ?? activeKab?.kode)
                  const value = kab.nilai2026[indicator.slug]
                  return (
                    <button
                      key={kab.kode}
                      type="button"
                      onClick={() => {
                    setSelectedKabKode(kab.kode)
                    if (province) {
                      writeStoredWilayahLabel(
                        `${displayKabName(kab)}, ${province.name}`,
                      )
                    }
                  }}
                      className={`flex w-full items-center justify-between rounded-[8px] px-3 py-2 text-left text-[12px] transition ${
                        active
                          ? 'border border-iq-blue/35 bg-iq-blue-soft font-bold text-iq-navy'
                          : 'border border-transparent hover:bg-iq-bg'
                      }`}
                    >
                      <span className="truncate">{displayKabName(kab)}</span>
                      <span className="shrink-0 text-[11px] tabular-nums text-iq-navy">
                        {formatEstimasiPct(value)}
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
                      onClick={() => {
                        setSelectedCode(prov.code)
                        writeStoredWilayahLabel(prov.name)
                        navigate(eksplorasiProvinsiPath(prov.slug))
                      }}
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
                        {formatEstimasiPct(prov.nilai2026[indicator.slug])}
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
                {isProvince && activeKab
                  ? displayKabName(activeKab)
                  : activeProvince.name}
              </p>
            </div>
            <Link
              to={
                isProvince && activeKab && province
                  ? profilKabupatenPath(province.slug, activeKab.slug)
                  : profilProvinsiPath(activeProvince.slug)
              }
              className="shrink-0 rounded-[8px] bg-iq-navy px-3 py-1.5 text-[11.5px] font-semibold text-white transition hover:bg-iq-navy-active"
            >
              Lihat profil →
            </Link>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <Card className="p-4!">
          <p className="text-[11px] font-semibold text-slate-500">
            Cakupan spasial
          </p>
          <p className="mt-1.5 text-[21px] font-extrabold text-iq-navy">
            {isProvince ? `${kabList.length} kab/kota` : '38 provinsi'}
          </p>
          <p className="mt-1 text-[11px] text-slate-400">
            {isProvince
              ? `${province?.name} • ${estimasiKabupaten.length} kabupaten/kota nasional`
              : 'Seluruh wilayah administratif Indonesia'}
          </p>
        </Card>
        <Card className="p-4!">
          <p className="text-[11px] font-semibold text-slate-500">
            Wilayah dengan estimasi
          </p>
          <p className="mt-1.5 text-[21px] font-extrabold text-iq-navy">
            {coverage}
          </p>
          <p className="mt-1 text-[11px] text-slate-400">
            {indicator.caption}
          </p>
        </Card>
        <Card className="p-4!">
          <p className="text-[11px] font-semibold text-slate-500">
            Nilai wilayah terpilih
          </p>
          <p className="mt-1.5 text-[21px] font-extrabold text-iq-navy tabular-nums">
            {formatEstimasiPct(
              isProvince
                ? (activeKab?.nilai2026[indicator.slug] ?? null)
                : (activeProvince.nilai2026[indicator.slug] ?? null),
            )}
          </p>
          <p className="mt-1 text-[11px] text-slate-400">
            {indicator.label} • estimasi 2026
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
        indicatorSlug={indicator.slug}
      />
    </PreviewShell>
  )
}
