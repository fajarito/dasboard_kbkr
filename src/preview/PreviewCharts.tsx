import { Link } from 'react-router-dom'
import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts'
import {
  previewComparisonBars,
  previewCoverageBands,
} from './previewData'

export function PreviewComparisonBars() {
  return (
    <section className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/30">
      <header className="mb-5">
        <h2 className="text-[15px] font-bold text-navy-950">
          Perbandingan Indikator Utama
        </h2>
        <p className="mt-0.5 text-[12px] text-slate-500">
          Capaian nasional · skala 0–100%
        </p>
      </header>

      <div className="flex flex-1 flex-col justify-center gap-5">
        {previewComparisonBars.map((bar) => {
          const detailHref =
            bar.key === 'mcpr'
              ? '/indikator/mcpr'
              : bar.key === 'unmet'
                ? '/indikator/unmet-need'
                : bar.key === 'demand'
                  ? '/indikator/demand-satisfied'
                  : undefined

          const row = (
            <div className="grid grid-cols-[110px_1fr_52px] items-center gap-3 sm:grid-cols-[140px_1fr_56px]">
              <p className="text-[13px] font-semibold text-navy-900">
                {bar.label}
              </p>
              <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full transition-[width] duration-700"
                  style={{ width: `${bar.value}%`, backgroundColor: bar.color }}
                />
              </div>
              <p className="text-right text-[13px] font-bold text-navy-950">
                {bar.valueLabel}
              </p>
            </div>
          )

          if (!detailHref) return <div key={bar.key}>{row}</div>

          return (
            <Link
              key={bar.key}
              to={detailHref}
              className="rounded-xl outline-offset-4 transition hover:bg-navy-50/80"
            >
              {row}
            </Link>
          )
        })}
      </div>
    </section>
  )
}

export function PreviewCoverageDonut() {
  return (
    <section className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/30">
      <header className="mb-2">
        <h2 className="text-[15px] font-bold text-navy-950">Cakupan Wilayah</h2>
        <p className="mt-0.5 text-[12px] text-slate-500">
          Distribusi capaian mCPR per provinsi
        </p>
      </header>

      <div className="flex flex-1 flex-col items-center gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative h-[200px] w-full max-w-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={previewCoverageBands}
                dataKey="value"
                nameKey="label"
                innerRadius={58}
                outerRadius={82}
                paddingAngle={2}
                stroke="none"
              >
                {previewCoverageBands.map((band) => (
                  <Cell key={band.key} fill={band.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-[28px] leading-none font-extrabold text-navy-950">
              38
            </p>
            <p className="mt-1 text-[12px] font-medium text-slate-500">
              Provinsi
            </p>
          </div>
        </div>

        <ul className="w-full space-y-2.5 sm:max-w-[150px]">
          {previewCoverageBands.map((band) => (
            <li
              key={band.key}
              className="flex items-center justify-between gap-3 text-[12px]"
            >
              <span className="inline-flex items-center gap-2 text-slate-600">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: band.color }}
                />
                {band.label}
              </span>
              <span className="font-bold text-navy-950">{band.value}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
