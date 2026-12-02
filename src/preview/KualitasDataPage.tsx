import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  matrixCols,
  matrixRows,
  readinessCards,
} from './previewData'
import { PreviewModal, type PreviewModalKind } from './PreviewModals'
import { PreviewShell } from './PreviewShell'
import {
  Card,
  FilterDropdown,
  SectionEyebrow,
  StatusChip,
} from './ui'

export function KualitasDataPage() {
  const [modal, setModal] = useState<PreviewModalKind>(null)
  const [wilayah, setWilayah] = useState('Nasional')
  const [periode, setPeriode] = useState('PK25')
  const [sumber, setSumber] = useState('Semua sumber')

  const handleReset = () => {
    setWilayah('Nasional')
    setPeriode('PK25')
    setSumber('Semua sumber')
  }

  return (
    <PreviewShell>
      {/* Header matching figma-kualitas-data-1-top */}
      <div>
        <SectionEyebrow>Tata kelola &amp; keandalan</SectionEyebrow>
        <h1 className="mt-1 text-[25px] leading-tight font-extrabold tracking-tight text-iq-navy">
          Kualitas Data &amp; Kesiapan Model
        </h1>
        <p className="mt-1 text-[12.5px] text-slate-500">
          Evaluasi kesiapan publikasi 12 indikator, kelengkapan pelaporan SIGA,
          dan kalibrasi estimasi model di seluruh wilayah.
        </p>
      </div>

      {/* Filter bar + Atur ulang */}
      <Card className="p-4!">
        <div className="flex flex-col gap-3 md:flex-row md:items-end">
          <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-3">
            <FilterDropdown
              label="Wilayah"
              value={wilayah}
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

      {/* Kesiapan Publikasi Indikator — 4 cards with Figma counts & subtitles */}
      <section className="space-y-3">
        <div>
          <h2 className="text-[15.5px] font-bold text-iq-navy">
            Kesiapan publikasi indikator
          </h2>
          <p className="mt-0.5 text-[11.5px] text-slate-400">
            Status 12 indikator prioritas berdasarkan validasi sumber dan
            pemodelan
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

      {/* 3 Status Assessment Cards */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {[
          {
            title: 'Kelengkapan pelaporan SIGA',
            desc: 'Proporsi fasilitas dan kabupaten/kota yang melapor tepat waktu pada periode terpilih.',
          },
          {
            title: 'Akurasi kalibrasi model',
            desc: 'Deviasi antara hasil estimasi model terhadap tolok ukur Pendataan Keluarga (PK25).',
          },
          {
            title: 'Rentang ketidakpastian (CI)',
            desc: 'Lebar interval kepercayaan 95% pada level kabupaten/kota untuk menentukan kelayakan rilis.',
          },
        ].map((item) => (
          <Card key={item.title} className="p-4!">
            <div className="flex items-start justify-between gap-2">
              <p className="text-[12.5px] font-bold text-iq-navy">
                {item.title}
              </p>
              <StatusChip status="belum" label="Belum dinilai" />
            </div>
            <p className="mt-2 text-[22px] font-extrabold text-slate-300">—</p>
            <p className="mt-1.5 text-[11.5px] leading-relaxed text-slate-500">
              {item.desc}
            </p>
          </Card>
        ))}
      </div>

      {/* Matriks Kinerja Regional (5 regions x 12 indicators) matching figma-kualitas-data-2-bottom */}
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-[15px] font-bold text-iq-navy">
              Matriks kinerja regional
            </h2>
            <p className="mt-0.5 text-[11.5px] text-slate-400">
              Status kesiapan data per provinsi rujukan × 12 indikator prioritas
            </p>
          </div>
          <Link
            to="/preview/analisis"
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
                        : cell === '!'
                          ? 'bg-iq-sim-bg text-iq-sim'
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
            Lengkap
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-flex h-4 w-5 items-center justify-center rounded bg-iq-sim-bg text-[10px] font-bold text-iq-sim">
              !
            </span>
            Perlu verifikasi
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-flex h-4 w-5 items-center justify-center rounded bg-iq-muted-bg text-[10px] font-bold text-slate-400">
              —
            </span>
            Belum tersedia
          </span>
        </div>
      </Card>

      {/* Bottom 2-column Narrative: Dua lensa, dua makna + Tindak lanjut prioritas */}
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
                Mencerminkan pencatatan layanan bulanan faskes. Sangat cepat
                untuk pemantauan operasional, namun sensitif terhadap
                keterlambatan dan cakupan pelaporan.
              </p>
            </div>
            <div className="rounded-[9px] border border-iq-line bg-iq-bg/70 p-3.5">
              <p className="text-[10.5px] font-bold tracking-[0.08em] text-iq-teal uppercase">
                Lensa 02 • Model &amp; PK25
              </p>
              <p className="mt-1.5 text-[12.5px] font-bold text-iq-navy">
                Estimasi kondisi populasi
              </p>
              <p className="mt-1 text-[11.5px] leading-relaxed text-slate-600">
                Menggabungkan survei/pendataan dan kovariat wilayah untuk
                memperkirakan capaian populasi sebenarnya termasuk akseptor di
                luar pencatatan rutin.
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <h2 className="text-[15px] font-bold text-iq-navy">
            Tindak lanjut prioritas
          </h2>
          <p className="mt-0.5 text-[11.5px] text-slate-400">
            Langkah teknis menuju rilis penuh estimasi 38 provinsi &amp; 514
            kabupaten/kota
          </p>

          <ol className="mt-4 space-y-2.5 text-[12px]">
            {[
              {
                n: '01',
                title: 'Finalisasi integrasi data rutin SIGA',
                detail:
                  'Menyambungkan agregasi bulanan faskes untuk indikator 01–09 agar pelaporan rutin tampil otomatis.',
              },
              {
                n: '02',
                title: 'Validasi model SAE tingkat kabupaten/kota',
                detail:
                  'Menghitung estimasi titik dan interval kepercayaan 95% terhadap tolok ukur PK25.',
              },
              {
                n: '03',
                title: 'Melengkapi geometri batas 514 kabupaten/kota',
                detail:
                  'Mengaktifkan peta choropleth drill-down kabupaten/kota pada halaman Eksplorasi Geografis.',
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
        selectedWilayah={wilayah}
        onSelectWilayah={setWilayah}
        selectedPeriode={periode}
        onSelectPeriode={setPeriode}
        selectedSumber={sumber}
        onSelectSumber={setSumber}
      />
    </PreviewShell>
  )
}
