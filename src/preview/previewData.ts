import {
  comparisonBars,
  coverageBands,
  indicators,
  overviewDataCaption,
  type Indicator,
} from '../data/overview'

/** Hero KPIs called out first on the Figma-informed Overview preview. */
export const heroIndicatorIds = ['01', '02', '05', '03'] as const

export const heroIndicators: Indicator[] = heroIndicatorIds
  .map((id) => indicators.find((item) => item.id === id))
  .filter((item): item is Indicator => Boolean(item))

export const allIndicators = indicators

export const previewComparisonBars = comparisonBars
export const previewCoverageBands = coverageBands
export const previewSourceCaption = overviewDataCaption

export const previewNav = [
  { id: 'overview', label: 'Overview', to: '/preview' },
  {
    id: 'indikator',
    label: '12 Indikator',
    to: '/preview/indikator',
    matchPrefix: '/preview/indikator',
  },
  { id: 'service', label: 'Service Statistics', to: '/preview/service' },
  {
    id: 'peta',
    label: 'Peta Capaian',
    to: '/preview/peta',
    matchPrefix: '/preview/peta',
  },
  { id: 'wilayah', label: 'Wilayah Prioritas', to: '/preview#wilayah' },
  { id: 'data', label: 'Data & Sumber', to: '/preview#data' },
] as const

export const serviceSummary = [
  {
    key: 'input',
    label: 'Input',
    title: 'Kapasitas & Kemitraan',
    value: '72%',
    hint: 'Kelengkapan faskes & kemitraan',
    tone: 'input' as const,
  },
  {
    key: 'proses',
    label: 'Proses',
    title: 'Aktivitas Layanan',
    value: '64%',
    hint: 'Pelaporan & kesiapan stok',
    tone: 'proses' as const,
  },
  {
    key: 'output',
    label: 'Output',
    title: 'Hasil Pelayanan',
    value: '81%',
    hint: 'Peserta baru / ulang / ganti',
    tone: 'output' as const,
  },
]
