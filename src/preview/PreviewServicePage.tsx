import { PreviewLayout } from './PreviewLayout'
import { serviceSummary } from './previewData'

const checklist = {
  input: [
    'Ketersediaan faskes KB',
    'Kerja sama BPJS / mitra',
    'Alat & obat kontrasepsi',
  ],
  proses: [
    'Kelengkapan pelaporan bulanan',
    'Informed consent tercatat',
    'Stok metode tersedia',
  ],
  output: [
    'Peserta KB baru',
    'Peserta KB ulang',
    'Perubahan metode',
  ],
}

export function PreviewServicePage() {
  return (
    <PreviewLayout mobileTitle="Service Statistics">
      <div>
        <h1 className="text-[22px] font-extrabold tracking-tight text-navy-950 sm:text-[26px]">
          Service Statistics
        </h1>
        <p className="mt-1 max-w-3xl text-[13px] text-slate-500 sm:text-[14px]">
          Input–Proses–Output sebagai sub-navigasi di dalam Service Statistics
          (bukan top-level sidebar), mengikuti usulan desain review.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {serviceSummary.map((item) => (
          <section
            key={item.key}
            className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/30"
          >
            <p
              className={`text-[11px] font-semibold tracking-[0.12em] uppercase ${
                item.tone === 'input'
                  ? 'text-input'
                  : item.tone === 'proses'
                    ? 'text-proses'
                    : 'text-output'
              }`}
            >
              {item.label}
            </p>
            <h2 className="mt-2 text-[16px] font-bold text-navy-950">
              {item.title}
            </h2>
            <p className="mt-4 text-[36px] leading-none font-extrabold text-navy-950">
              {item.value}
            </p>
            <p className="mt-2 text-[12px] text-slate-500">{item.hint}</p>
            <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
              {checklist[item.key as keyof typeof checklist].map((row) => (
                <li
                  key={row}
                  className="flex items-start gap-2 text-[13px] text-slate-600"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-300" />
                  {row}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </PreviewLayout>
  )
}
