import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  estimasiIndicators,
  estimasiKabupaten,
  estimasiProvinces,
  kabupatenInProvince,
  parseWilayahLabel,
} from '../data/estimasi2026'
import {
  matrixCols,
  readinessCards,
  readStoredWilayahLabel,
  SUMBER_DATA_MODEL,
  writeStoredWilayahLabel,
} from './previewData'
import { PreviewModal, type PreviewModalKind } from './PreviewModals'
import { PreviewShell } from './PreviewShell'
import { analisisPath } from './paths'
import { Card, FilterDropdown, SectionEyebrow, StatusChip } from './ui'

const REFERENCE_PROVINCES = [
  'aceh',
  'dki-jakarta',
  'jawa-barat',
  'nusa-tenggara-timur',
  'papua',
]

export function KualitasDataPage() {
  const [modal, setModal] = useState<PreviewModalKind>(null)
  const [wilayahLabel, setWilayahLabel] = useState(readStoredWilayahLabel)
  const [periode, setPeriode] = useState(SUMBER_DATA_MODEL)
  const [sumber, setSumber] = useState(SUMBER_DATA_MODEL)
  const wilayah = parseWilayahLabel(wilayahLabel)

  const handleReset = () => {
    writeStoredWilayahLabel('Nasional')
    setWilayahLabel('Nasional')
    setPeriode(SUMBER_DATA_MODEL)
    setSumber(SUMBER_DATA_MODEL)
  }

  const coverage = useMemo(() => {
    const rows =
      wilayah.level === 'nasional'
        ? estimasiKabupaten
        : kabupatenInProvince(wilayah.province.slug)
    return estimasiIndicators.map((indicator) => ({
      slug: indicator.slug,
      covered: rows.filter((kab) => kab.nilai2026[indicator.slug] != null)
        .length,
      total: rows.length,
    }))
  }, [wilayah])

  const matrixRows = useMemo(() => {
    if (wilayah.level === 'nasional') {
      return REFERENCE_PROVINCES.map((slug) => {
        const province = estimasiProvinces.find((p) => p.slug === slug)
        return {
          wilayah: province?.name ?? slug,
          cells: estimasiIndicators.map((indicator) => {
            const value =
              periode === 'PK 2025'
                ? province?.pk2025[indicator.slug]
                : province?.nilai2026[indicator.slug]
            return value == null ? '—' : 'L'
          }),
        }
      })
    }
    const kabs = kabupatenInProvince(wilayah.province.slug).slice(0, 12)
    return kabs.map((kab) => ({
      wilayah: kab.nama,
      cells: estimasiIndicators.map((indicator) => {
        const value =
          periode === 'PK 2025'
            ? kab.pk2025[indicator.slug]
            : kab.nilai2026[indicator.slug]
        return value == null ? '—' : 'L'
      }),
    }))
  }, [wilayah, periode])

  const completeIndicators = coverage.filter(
    (item) => item.covered === item.total,
  ).length

  return (
    <PreviewShell>
      <div>
        <SectionEyebrow>Tata kelola &amp; keandalan</SectionEyebrow>
        <h1 className="mt-1 text-[25px] leading-tight font-extrabold tracking-tight text-iq-navy">
          Kualitas Data &amp; Kesiapan Model
        </h1>
        <p className="mt-1 text-[12.5px] text-slate-500">
          Kesiapan publikasi 12 indikator dan kelengkapan estimasi 2026 di{' '}
          {wilayah.label}.
        </p>
      </div>

      <Card className="p-4!">
        <div className="flex flex-col gap-3 md:flex-row md:items-end">
          <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-3">
            <FilterDropdown
              label="Wilayah"
              value={wilayah.label}
              onClick={() => setModal('wilayah')}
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
          <button
            type="button"
            onClick={handleReset}
            className="h-[37px] shrink-0 rounded-[8px] border border-iq-line bg-iq-bg px-4 text-[12px] font-semibold text-iq-navy transition hover:border-iq-blue/50 hover:bg-white"
          >
            Atur ulang
          </button>
        </div>
      </Card>

      <section className="space-y-3">
        <div>
          <h2 className="text-[15.5px] font-bold text-iq-navy">
            Kesiapan publikasi indikator
          </h2>
          <p className="mt-0.5 text-[11.5px] text-slate-400">
            Status 12 indikator prioritas berdasarkan slide model SIGA
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {readinessCards.map((c) => {
            const accentClass =
              c.tone === 'ready'
                ? 'border-t-emerald-500'
                : c.tone === 'adjust'
                  ? 'border-t-iq-blue'
                  : c.tone === 'limited'
                    ? 'border-t-amber-500'
                    : 'border-t-rose-400'
            return (
              <Card
                key={c.title}
                className={`border-t-[3px] p-4! ${accentClass}`}
              >
                <p className="text-[12px] font-bold text-iq-navy">{c.title}</p>
                <p className="mt-2 text-[26px] leading-none font-extrabold text-iq-navy tabular-nums">
                  {c.count}
                  <span className="ml-1.5 text-[11.5px] font-medium text-slate-400">
                    {c.label}
                  </span>
                </p>
                <p className="mt-2 text-[11.5px] leading-snug text-slate-500">
                  {c.desc}
                </p>
              </Card>
            )
          })}
        </div>
      </section>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <Card className="p-4!">
          <div className="flex items-start justify-between gap-2">
            <p className="text-[12.5px] font-bold text-iq-navy">
              Kelengkapan estimasi kabupaten/kota
            </p>
            <StatusChip status="model" label="Estimasi 2026" />
          </div>
          <p className="mt-2 text-[22px] font-extrabold text-iq-navy tabular-nums">
            {coverage.reduce((sum, item) => sum + item.covered, 0)} /{' '}
            {coverage.reduce((sum, item) => sum + item.total, 0)}
          </p>
          <p className="mt-1.5 text-[11.5px] leading-relaxed text-slate-500">
            Sel kosong pada workbook tetap ditandai data belum tersedia.
          </p>
        </Card>
        <Card className="p-4!">
          <div className="flex items-start justify-between gap-2">
            <p className="text-[12.5px] font-bold text-iq-navy">
              Indikator dengan cakupan penuh
            </p>
            <StatusChip
              status={completeIndicators ? 'model' : 'belum'}
              label={completeIndicators ? 'Lengkap' : 'Parsial'}
            />
          </div>
          <p className="mt-2 text-[22px] font-extrabold text-iq-navy tabular-nums">
            {completeIndicators} / 12
          </p>
          <p className="mt-1.5 text-[11.5px] leading-relaxed text-slate-500">
            Indikator yang punya estimasi 2026 pada seluruh kabupaten/kota di
            lingkup terpilih.
          </p>
        </Card>
        <Card className="p-4!">
          <div className="flex items-start justify-between gap-2">
            <p className="text-[12.5px] font-bold text-iq-navy">
              Rentang ketidakpastian (CI)
            </p>
            <StatusChip status="belum" label="Tidak ditampilkan" />
          </div>
          <p className="mt-2 text-[22px] font-extrabold text-slate-300">—</p>
          <p className="mt-1.5 text-[11.5px] leading-relaxed text-slate-500">
            Interval 90% tersedia pada beberapa sheet, tetapi halaman ini hanya
            menampilkan nilai titik estimasi 2026.
          </p>
        </Card>
      </div>

      <Card>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-[15px] font-bold text-iq-navy">
              Matriks kinerja regional
            </h2>
            <p className="mt-0.5 text-[11.5px] text-slate-400">
              {wilayah.level === 'nasional'
                ? 'Ketersediaan nilai pada lima provinsi rujukan × 12 indikator'
                : `Sampel kabupaten/kota ${wilayah.province.name} × 12 indikator`}
            </p>
          </div>
          <Link
            to={analisisPath}
            className="text-[12px] font-semibold text-iq-blue hover:underline"
          >
            Lihat definisi indikator ›
          </Link>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-[11.5px]">
            <thead>
              <tr className="border-b border-iq-line text-[10px] font-bold tracking-[0.06em] text-slate-400 uppercase">
                <th className="py-2 pr-3">Wilayah</th>
                {matrixCols.map((col) => (
                  <th key={col} className="px-1.5 py-2 text-center">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-iq-line/60">
              {matrixRows.map((row) => (
                <tr key={row.wilayah} className="hover:bg-iq-bg/50">
                  <td className="py-2.5 pr-3 font-semibold text-iq-navy">
                    {row.wilayah}
                  </td>
                  {row.cells.map((cell, idx) => {
                    const cls =
                      cell === 'L'
                        ? 'bg-iq-ref-bg text-iq-ref'
                        : 'bg-iq-muted-bg text-slate-400'
                    return (
                      <td
                        key={`${row.wilayah}-${matrixCols[idx]}`}
                        className="px-1.5 py-2 text-center"
                      >
                        <span
                          className={`inline-flex h-6 w-8 items-center justify-center rounded-[5px] text-[11px] font-bold ${cls}`}
                        >
                          {cell}
                        </span>
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-4 border-t border-iq-line/70 pt-3 text-[11px] text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-flex h-4 w-5 items-center justify-center rounded bg-iq-ref-bg text-[10px] font-bold text-iq-ref">
              L
            </span>
            Nilai tersedia
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-flex h-4 w-5 items-center justify-center rounded bg-iq-muted-bg text-[10px] font-bold text-slate-400">
              —
            </span>
            Data belum tersedia
          </span>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Card>
          <h2 className="text-[15px] font-bold text-iq-navy">
            Dua lensa, dua makna
          </h2>
          <p className="mt-0.5 text-[11.5px] text-slate-400">
            Memahami perbedaan antara angka pelaporan rutin dan estimasi
            populasi
          </p>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-[9px] border border-iq-line bg-iq-bg/70 p-3.5">
              <p className="text-[10.5px] font-bold tracking-[0.08em] text-iq-blue uppercase">
                Lensa 01 • Rutin SIGA
              </p>
              <p className="mt-1.5 text-[12.5px] font-bold text-iq-navy">
                Kinerja layanan fasilitas
              </p>
              <p className="mt-1 text-[11.5px] leading-relaxed text-slate-600">
                Mencerminkan pencatatan layanan faskes pada jendela observasi
                SIGA. Cepat untuk pemantauan operasional, namun bergantung pada
                kelengkapan pelaporan.
              </p>
            </div>
            <div className="rounded-[9px] border border-iq-line bg-iq-bg/70 p-3.5">
              <p className="text-[10.5px] font-bold tracking-[0.08em] text-iq-teal uppercase">
                Lensa 02 • Estimasi 2026
              </p>
              <p className="mt-1.5 text-[12.5px] font-bold text-iq-navy">
                Estimasi kondisi populasi
              </p>
              <p className="mt-1 text-[11.5px] leading-relaxed text-slate-600">
                Nilai estimasi 2026 pada nasional, provinsi, dan kabupaten/kota
                sesuai sel yang terisi di workbook estimasi.
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <h2 className="text-[15px] font-bold text-iq-navy">
            Tindak lanjut prioritas
          </h2>
          <p className="mt-0.5 text-[11.5px] text-slate-400">
            Kelengkapan yang masih terbuka pada estimasi 38 provinsi dan 514
            kabupaten/kota
          </p>

          <ol className="mt-4 space-y-2.5 text-[12px]">
            {[
              {
                n: '01',
                title: 'Melengkapi sel estimasi yang kosong',
                detail:
                  'Kabupaten/kota tanpa nilai PK 2025 yang memadai tidak memiliki estimasi 2026 pada beberapa indikator.',
              },
              {
                n: '02',
                title: 'Menampilkan geometri kabupaten/kota',
                detail:
                  'Choropleth saat ini memakai batas 34 provinsi; daftar kabupaten/kota sudah memakai estimasi 2026.',
              },
              {
                n: '03',
                title: 'Menjaga sumber Dallap / SIGA',
                detail:
                  'Setiap indikator tetap menampilkan keterangan sumber bergaya Dallap Tabel N - SIGA sesuai slide.',
              },
            ].map((step) => (
              <li
                key={step.n}
                className="flex gap-3 rounded-[9px] border border-iq-line/80 bg-white p-3"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-iq-navy text-[10.5px] font-bold text-white">
                  {step.n}
                </span>
                <div>
                  <p className="font-bold text-iq-navy">{step.title}</p>
                  <p className="mt-0.5 text-[11.5px] leading-relaxed text-slate-500">
                    {step.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Card>
      </div>

      <PreviewModal
        open={modal}
        onClose={() => setModal(null)}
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
        selectedPeriode={periode}
        onSelectPeriode={setPeriode}
        selectedSumber={sumber}
        onSelectSumber={setSumber}
      />
    </PreviewShell>
  )
}
