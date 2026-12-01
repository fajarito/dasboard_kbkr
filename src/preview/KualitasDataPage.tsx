import {
  matrixCols,
  matrixRows,
  readinessCards,
} from './previewData'
import { PreviewShell } from './PreviewShell'
import { Card, Field, SectionEyebrow, StatusChip } from './ui'

const toneClass = {
  ready: 'border-[#d7e4f5] bg-[#f3f7fc]',
  adjust: 'border-[#e4d7f5] bg-[#f7f2fc]',
  limited: 'border-[#efe3c7] bg-[#fbf6ea]',
  blocked: 'border-[#f0d0d0] bg-[#fbf1f1]',
} as const

export function KualitasDataPage() {
  return (
    <PreviewShell>
      <div className="space-y-2">
        <SectionEyebrow>Tata kelola data</SectionEyebrow>
        <h1 className="text-[26px] font-extrabold tracking-tight text-iq-navy sm:text-[28px]">
          Kualitas Data
        </h1>
        <p className="text-[13px] text-slate-500">
          Kelayakan publikasi, cakupan, dan konsistensi pelaporan.
        </p>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-iq-line/80 bg-white p-4 shadow-sm lg:flex-row lg:items-end">
        <Field label="Provinsi" value="Semua provinsi" />
        <Field label="Kabupaten/kota" value="Semua kabupaten/kota" />
        <Field label="Periode" value="PK25" />
        <button
          type="button"
          className="rounded-xl border border-iq-line px-3.5 py-2.5 text-[12px] font-semibold text-iq-navy"
        >
          Atur ulang
        </button>
      </div>

      <section className="space-y-3">
        <h2 className="text-[15px] font-bold text-iq-navy">
          Kesiapan publikasi indikator
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {readinessCards.map((card) => (
            <div
              key={card.title}
              className={`rounded-2xl border p-4 ${toneClass[card.tone]}`}
            >
              <p className="text-[28px] leading-none font-extrabold text-iq-navy">
                {card.count}{' '}
                <span className="text-[13px] font-semibold text-slate-500">
                  {card.label}
                </span>
              </p>
              <p className="mt-3 text-[13px] font-semibold text-iq-navy">
                {card.title}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {[
          'Kelengkapan pelaporan',
          'Cakupan kabupaten/kota',
          'Temuan kualitas data',
        ].map((title) => (
          <Card key={title}>
            <p className="text-[13px] font-semibold text-iq-navy">{title}</p>
            <div className="mt-4">
              <StatusChip status="validasi" label="Belum dinilai" />
            </div>
            <p className="mt-3 text-[12px] text-slate-400">
              Anomali dan inkonsistensi akan ditampilkan setelah validasi.
            </p>
          </Card>
        ))}
      </div>

      <Card>
        <h2 className="text-[15px] font-bold text-iq-navy">
          Matriks kinerja regional
        </h2>
        <div className="mt-3 overflow-x-auto">
          <table className="min-w-full text-center text-[11px]">
            <thead>
              <tr className="text-slate-400">
                <th className="py-2 pr-3 text-left font-semibold">Wilayah</th>
                {matrixCols.map((col) => (
                  <th key={col} className="px-1.5 py-2 font-semibold">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {matrixRows.map((row) => (
                <tr key={row.wilayah} className="border-t border-iq-line/70">
                  <td className="py-2.5 pr-3 text-left font-semibold text-iq-navy">
                    {row.wilayah}
                  </td>
                  {row.cells.map((cell, i) => (
                    <td key={`${row.wilayah}-${i}`} className="px-1.5 py-2.5">
                      <span
                        className={`inline-flex h-6 w-6 items-center justify-center rounded-md text-[11px] font-bold ${
                          cell === 'L'
                            ? 'bg-iq-blue-soft text-iq-blue'
                            : cell === '!'
                              ? 'bg-iq-sim-bg text-iq-sim'
                              : 'bg-iq-muted-bg text-slate-400'
                        }`}
                      >
                        {cell}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[11px] text-slate-400">
          L = lengkap · ! = perlu ditinjau · — = belum tersedia
        </p>
      </Card>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Card>
          <h2 className="text-[15px] font-bold text-iq-navy">
            Dua lensa, dua makna
          </h2>
          <p className="mt-2 text-[12px] leading-relaxed text-slate-500">
            Referensi PK25 menandai arah kebijakan. Data rutin SIGA menandai
            kelayakan operasional. Jangan samakan keduanya tanpa catatan
            metodologi.
          </p>
        </Card>
        <Card>
          <h2 className="text-[15px] font-bold text-iq-navy">
            Tindak lanjut prioritas
          </h2>
          <ol className="mt-3 space-y-2 text-[13px] text-slate-600">
            <li>
              <span className="font-semibold text-iq-navy">01</span> Validasi
              definisi dan penyebut
            </li>
            <li>
              <span className="font-semibold text-iq-navy">02</span> Harmonisasi
              periode pelaporan
            </li>
            <li>
              <span className="font-semibold text-iq-navy">03</span> Tinjau temuan
              sebelum publikasi
            </li>
          </ol>
        </Card>
      </div>
    </PreviewShell>
  )
}
