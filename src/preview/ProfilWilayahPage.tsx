import { Link } from 'react-router-dom'
import { kabListJabar, wilayahIndicators } from './previewData'
import { PreviewShell } from './PreviewShell'
import { Card, SectionEyebrow, StatusChip } from './ui'

export function ProfilWilayahPage() {
  return (
    <PreviewShell>
      <div className="space-y-1">
        <SectionEyebrow>Profil provinsi</SectionEyebrow>
        <h1 className="text-[28px] font-extrabold tracking-tight text-iq-navy">
          Jawa Barat
        </h1>
        <p className="text-[12px] text-slate-500">Nasional / Jawa Barat</p>
      </div>

      <section className="overflow-hidden rounded-2xl bg-iq-navy text-white shadow-sm">
        <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 className="text-[20px] font-extrabold">Jawa Barat</h2>
            <p className="mt-1 text-[12px] text-slate-300">
              Profil provinsi · Indonesia
            </p>
          </div>
          <button
            type="button"
            className="rounded-full bg-white/10 px-3.5 py-2 text-[12px] font-semibold text-white"
          >
            Data wilayah belum tersedia
          </button>
        </div>
        <div className="grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-4">
          {[
            ['Penduduk', '—'],
            ['Pasangan usia subur', '—'],
            ['Peserta KB aktif', '—'],
            ['Kabupaten/kota', '27'],
          ].map(([label, value]) => (
            <div key={label} className="bg-iq-navy-deep px-4 py-4">
              <p className="text-[11px] text-slate-300">{label}</p>
              <p className="mt-2 text-[22px] font-extrabold">{value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-[15px] font-bold text-iq-navy">
          12 indikator wilayah
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {wilayahIndicators.map((item) => (
            <Link
              key={item.id}
              to="/preview/analisis"
              className="rounded-2xl border border-iq-line/80 bg-white p-4 shadow-sm transition hover:border-iq-blue/40"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-[12px] font-semibold text-iq-navy">
                  {item.label}
                </p>
                <span className="text-iq-blue">↗</span>
              </div>
              <p className="mt-4 text-[18px] font-extrabold text-slate-400">
                — Belum tersedia
              </p>
              <p className="mt-3 text-[11px] text-slate-400">
                Nasional PK25{' '}
                <span className="font-semibold text-iq-navy">
                  {item.pk25 ?? '—'}
                </span>
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-[15px] font-bold text-iq-navy">
          Perbandingan berjenjang
        </h2>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {[
            ['Kabupaten/kota', '—', 'Belum dipilih'],
            ['Provinsi', '—', 'Jawa Barat'],
            ['Nasional', '81,00–85,11%', 'Demand Satisfied · PK25'],
          ].map(([title, value, note]) => (
            <Card key={title}>
              <p className="text-[12px] font-semibold text-slate-500">{title}</p>
              <p className="mt-3 text-[22px] font-extrabold text-iq-navy">
                {value}
              </p>
              <p className="mt-2 text-[11px] text-slate-400">{note}</p>
            </Card>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Card>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-[15px] font-bold text-iq-navy">
              Tren historis wilayah
            </h2>
            <StatusChip status="belum" label="Belum tersedia" />
          </div>
          <div className="rounded-xl border border-dashed border-iq-line bg-iq-bg/70 px-4 py-12 text-center text-[13px] text-slate-500">
            Seri waktu wilayah belum tersedia.
          </div>
        </Card>

        <Card>
          <h2 className="text-[15px] font-bold text-iq-navy">
            Rincian kabupaten/kota
          </h2>
          <ul className="mt-3 space-y-1">
            {kabListJabar.map((name) => (
              <li key={name}>
                <div className="flex items-center justify-between rounded-xl px-3 py-2.5 text-[13px] hover:bg-iq-bg">
                  <span className="font-semibold text-iq-navy">{name}</span>
                  <span className="text-slate-400">—</span>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card>
        <h2 className="text-[15px] font-bold text-iq-navy">
          Sumber & kelengkapan
        </h2>
        <p className="mt-2 text-[12px] text-slate-500">
          Referensi nasional PK25 ditampilkan sebagai pembanding. Data rutin
          SIGA per wilayah pada prototipe masih kosong (tampil sebagai —).
        </p>
      </Card>
    </PreviewShell>
  )
}
