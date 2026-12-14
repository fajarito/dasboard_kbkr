import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { TrendPoint } from '../data/estimasi2026'
import { EmptyTrendPlot } from './ui'

const COLORS = ['#2d73be', '#d85c5c', '#179b8b']

type Series = {
  key: string
  label: string
  color?: string
  points: TrendPoint[]
}

export function TrendPlot({
  series,
  emptyMessage = 'Data historis belum tersedia',
  xLabel = 'Periode observasi',
  heightClassName = 'h-[245px]',
}: {
  series: Series[]
  emptyMessage?: string
  xLabel?: string
  heightClassName?: string
}) {
  const periods = Array.from(
    new Set(series.flatMap((item) => item.points.map((p) => p.period))),
  )
  const usable = series.filter((item) => item.points.length >= 2)

  if (usable.length === 0 || periods.length < 2) {
    return (
      <EmptyTrendPlot
        message={emptyMessage}
        xLabel={xLabel}
        heightClassName={heightClassName}
      />
    )
  }

  const data = periods.map((period) => {
    const row: Record<string, string | number | null> = { period }
    for (const item of series) {
      const hit = item.points.find((p) => p.period === period)
      row[item.key] = hit ? hit.value : null
    }
    return row
  })

  return (
    <div className={heightClassName}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 8 }}>
          <CartesianGrid stroke="#e2e8f0" strokeDasharray="4 4" />
          <XAxis
            dataKey="period"
            tick={{ fontSize: 10, fill: '#64748b' }}
            interval={0}
            angle={periods.length > 5 ? -20 : 0}
            textAnchor={periods.length > 5 ? 'end' : 'middle'}
            height={periods.length > 5 ? 48 : 28}
          />
          <YAxis
            tick={{ fontSize: 10, fill: '#64748b' }}
            tickFormatter={(v: number) => `${v}%`}
            width={42}
          />
          <Tooltip
            formatter={(value) =>
              typeof value === 'number'
                ? `${value.toFixed(1).replace('.', ',')}%`
                : '—'
            }
          />
          {series.map((item, idx) => (
            <Line
              key={item.key}
              type="monotone"
              dataKey={item.key}
              name={item.label}
              stroke={item.color ?? COLORS[idx % COLORS.length]}
              strokeWidth={2}
              dot={{ r: 3 }}
              connectNulls={false}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
