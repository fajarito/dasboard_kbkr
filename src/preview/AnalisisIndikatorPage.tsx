import { Link } from 'react-router-dom'
import { IndonesiaChoroplethMap } from '../components/IndonesiaChoroplethMap'
import { mapIndicatorById, valuesByCode } from '../data/mapIndicators'
import { provinceRanking } from './previewData'
import { PreviewShell } from './PreviewShell'
import { Card, SectionEyebrow, StatusChip } from './ui'

const demand = mapIndicatorById['demand-satisfied']
const demandByCode = valuesByCode(demand.getRows())

const metricCards = [
  {
    title: 'Nilai rutin SIGA',
    value: '—',
    chip: { status: 'rutin' as const, label: 'Data rutin' },
    note: 'Belum tersedia',
  },
  {
    title: 'Estimasi terkoreksi',
    value: '—',
    chip: { status: 'penyesuaian' as const, label: 'Estimasi penyesuaian' },
    note: 'Belum tersedia',
  },
  {
    title: 'Estimasi model',
    value: '—',
    chip: { status: 'model' as const, label: 'Model rekomendasi' },
    note: 'Belum tersedia',
  },
  {
    title: 'Tolok ukur PK25',
    value: '81,00–85,11%',
    chip: { status: 'referensi' as const, label: 'Data referensi' },
    note: 'Referensi Portal PK25',
  },
]

export function AnalisisIndikatorPage() {
  return (
    <PreviewShell>
      <div className="space-y-2">
        <SectionEyebrow>Wilayah aktif · Nasional</SectionEyebrow>
        <h1 className="text-[28px] font-extrabold tracking-tight text-iq-navy">
          Demand Satisfied
        </h1>
        <p className="max-w-2xl text-[13px] text-slate-500">
          Persentase kebutuhan ber-KB yang terpenuhi dengan kontrasepsi modern.
        </p>
      </div>

      <div className="rounded-2xl border border-[#d7e8f8] bg-[#f3f8fd] px-4 py-3 text-[12px] text-slate-600">
        <span className="font-semibold text-iq-navy">
          Referensi Portal PK25
        </span>{' '}
        · Bukan capaian rutin dalam SIGA
        <span className="ml-3 inline-flex rounded-lg border border-iq-line bg-white px-2.5 py-1 text-[11px] font-semibold text-iq-navy">
          Demand Satisfied ▾
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
        {metricCards.map((card) => (
          <Card key={card.title}>
            <p className="text-[12px] font-semibold text-slate-500">
              {card.title}
            </p>
            <p className="mt-3 text-[28px] leading-none font-extrabold text-iq-navy">
              {card.value}
            </p>
            <div className="mt-3">
              <StatusChip status={card.chip.status} label={card.chip.label} />
            </div>
            <p className="mt-2 text-[11px] text-slate-400">{card.note}</p>
          </Card>
        ))}
      </div>

      <Card>
        <div className="mb-3 flex items-center justify-between gap-2">
          <div>
            <h2 className="text-[15px] font-bold text-iq-navy">Tren historis</h2>
            <p className="text-[11px] text-slate-400">
              Belum ada seri waktu tervalidasi
            </p>
          </div>
          <StatusChip status="belum" label="Belum tersedia" />
        </div>
        <div className="rounded-xl border border-dashed border-iq-line bg-iq-bg/70 px-4 py-12 text-center text-[13px] text-slate-500">
          Belum ada seri waktu tervalidasi.
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Card>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-[15px] font-bold text-iq-navy">
              Distribusi regional
            </h2>
            <StatusChip status="simulasi" label="Simulasi" />
          </div>
          <IndonesiaChoroplethMap
            heightClassName="h-[240px]"
            showLegend={false}
            valuesByCode={demandByCode}
            valueKind={demand.kind}
            higherIsBetter={demand.higherIsBetter}
            formatValue={demand.formatValue}
            legendTitle="Demand Satisfied"
          />
          <Link
            to="/preview/eksplorasi"
            className="mt-3 inline-flex text-[12px] font-semibold text-iq-blue hover:underline"
          >
            Buka eksplorasi geografis →
          </Link>
        </Card>

        <Card>
          <h2 className="text-[15px] font-bold text-iq-navy">
            Cakupan & kualitas data
          </h2>
          <ul className="mt-4 space-y-3 text-[13px]">
            <li className="flex items-center justify-between border-b border-iq-line/70 pb-2">
              <span className="text-slate-500">Kelengkapan pelaporan</span>
              <StatusChip status="validasi" label="Belum dinilai" />
            </li>
            <li className="flex items-center justify-between border-b border-iq-line/70 pb-2">
              <span className="text-slate-500">Kabupaten/kota tercakup</span>
              <span className="font-semibold">— / 514</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-slate-500">Status validasi</span>
              <StatusChip status="validasi" label="Belum dinilai" />
            </li>
          </ul>
          <Link
            to="/preview/kualitas"
            className="mt-4 inline-flex text-[12px] font-semibold text-iq-blue hover:underline"
          >
            Tinjau kualitas data →
          </Link>
        </Card>
      </div>

      <Card>
        <h2 className="text-[15px] font-bold text-iq-navy">Peringkat wilayah</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="min-w-full text-left text-[12px]">
            <thead className="text-slate-400">
              <tr>
                <th className="py-2 pr-3 font-semibold">Wilayah</th>
                <th className="py-2 pr-3 font-semibold">Nilai rutin</th>
                <th className="py-2 pr-3 font-semibold">Estimasi</th>
                <th className="py-2 pr-3 font-semibold">Selisih nasional</th>
                <th className="py-2 font-semibold">Kualitas</th>
              </tr>
            </thead>
            <tbody>
              {provinceRanking.map((row) => (
                <tr key={row.name} className="border-t border-iq-line/70">
                  <td className="py-2.5 pr-3 font-semibold text-iq-navy">
                    {row.name}
                  </td>
                  <td className="py-2.5 pr-3 text-slate-400">—</td>
                  <td className="py-2.5 pr-3 tabular-nums">{row.value}</td>
                  <td className="py-2.5 pr-3 text-slate-400">—</td>
                  <td className="py-2.5">
                    <StatusChip status="simulasi" label="Simulasi" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card>
        <h2 className="text-[15px] font-bold text-iq-navy">
          Metodologi & sumber data
        </h2>
        <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
          {[
            ['Referensi', 'Portal PK25 sebagai tolok ukur nasional.'],
            [
              'Penyesuaian & proksi',
              'Estimasi terkoreksi belum tersedia pada prototipe.',
            ],
            [
              'Interpretasi',
              'Nilai simulasi tidak untuk publikasi statistik resmi.',
            ],
          ].map(([title, body]) => (
            <div
              key={title}
              className="rounded-xl border border-iq-line bg-iq-bg/60 p-3"
            >
              <p className="text-[12px] font-bold text-iq-navy">{title}</p>
              <p className="mt-1 text-[12px] text-slate-500">{body}</p>
            </div>
          ))}
        </div>
      </Card>
    </PreviewShell>
  )
}
