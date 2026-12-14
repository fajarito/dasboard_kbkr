import {
  estimasiIndicators,
  estimasiProvinces,
  formatEstimasiPct,
  pk25Label,
  statusChipFor,
} from '../data/estimasi2026'
import {
  analisisPath,
  eksplorasiPath,
  homePath,
  kualitasPath,
  profilPath,
} from './paths'

export type IqStatus =
  | 'simulasi-blue'
  | 'simulasi-amber'
  | 'belum'
  | 'rentang'
  | 'referensi'
  | 'rutin'
  | 'model'
  | 'penyesuaian'
  | 'validasi'

export type IqIndicator = {
  id: string
  slug: string
  label: string
  value: string
  status: IqStatus
  statusLabel: string
  pk25: string
  blurb: string
  caption: string
  isRange?: boolean
}

const blurbs: Record<string, string> = {
  'demand-satisfied':
    'Persentase kebutuhan ber-KB yang terpenuhi dengan kontrasepsi modern.',
  ktd: 'Persentase kehamilan yang tidak diinginkan di antara seluruh kehamilan.',
  mcpr: 'Persentase pasangan usia subur yang menggunakan metode kontrasepsi modern.',
  'unmet-need':
    'Persentase pasangan usia subur yang ingin menunda atau membatasi kelahiran namun tidak ber-KB.',
  mkjp: 'Proporsi peserta KB aktif yang menggunakan Metode Kontrasepsi Jangka Panjang.',
  mii: 'Method Information Index — kualitas informasi konseling kontrasepsi.',
  ikp: 'Indeks Kualitas Pelayanan keluarga berencana di fasilitas kesehatan.',
  'pa-pria': 'Partisipasi pria dalam penggunaan metode kontrasepsi modern.',
  keterpaparan:
    'Tingkat keterpaparan masyarakat terhadap informasi program KBKR.',
  dcr: 'Discontinuation Rate — tingkat putus pakai kontrasepsi dalam 12 bulan.',
  kbpp: 'Cakupan pelayanan KB pascapersalinan pada periode nifas.',
  'kehamilan-4t':
    'Proporsi kehamilan dengan risiko terlalu muda, tua, dekat, atau banyak.',
}

export const nationalIndicators: IqIndicator[] = estimasiIndicators.map(
  (indicator) => {
    const value = indicator.national.nilai2026
    const chip = statusChipFor(indicator, value)
    return {
      id: indicator.id,
      slug: indicator.slug,
      label: indicator.label,
      value: formatEstimasiPct(value),
      status: chip.status,
      statusLabel: chip.label,
      pk25: pk25Label(indicator),
      blurb: blurbs[indicator.slug] ?? indicator.label,
      caption: indicator.caption,
    }
  },
)

export const wilayahIndicators = estimasiIndicators.map((indicator) => ({
  id: indicator.id,
  slug: indicator.slug,
  label: indicator.label,
  pk25: pk25Label(indicator),
  blurb: blurbs[indicator.slug] ?? indicator.label,
  caption: indicator.caption,
}))

export const previewNav = [
  { id: '01', label: 'Dashboard Nasional', to: homePath },
  { id: '02', label: 'Eksplorasi Geografis', to: eksplorasiPath },
  { id: '03', label: 'Analisis Indikator', to: analisisPath },
  { id: '04', label: 'Profil Wilayah', to: profilPath },
  { id: '05', label: 'Kualitas Data', to: kualitasPath },
] as const

const WILAYAH_STORAGE_KEY = 'kbkr-selected-wilayah'

export function readStoredWilayahLabel(): string {
  if (typeof window === 'undefined') return 'Nasional'
  return window.sessionStorage.getItem(WILAYAH_STORAGE_KEY) ?? 'Nasional'
}

export function writeStoredWilayahLabel(label: string) {
  if (typeof window === 'undefined') return
  window.sessionStorage.setItem(WILAYAH_STORAGE_KEY, label)
}

export function formatPctComma(value: number): string {
  return formatEstimasiPct(value)
}

export const provinceOptions = estimasiProvinces

export const readinessCards = [
  {
    count: '0',
    label: 'indikator',
    title: 'Layak pakai penuh',
    desc: 'Siap diterbitkan tanpa koreksi tambahan',
    tone: 'ready' as const,
  },
  {
    count: '5',
    label: 'indikator',
    title: 'Layak pakai dengan koreksi',
    desc: 'Nilai rutin dikoreksi sebelum publikasi',
    tone: 'adjust' as const,
  },
  {
    count: '5',
    label: 'indikator',
    title: 'Layak pakai terbatas',
    desc: 'Interpretasi dengan catatan',
    tone: 'limited' as const,
  },
  {
    count: '2',
    label: 'indikator',
    title: 'Tidak layak dengan nama resmi',
    desc: 'Gunakan sebagai informasi pelengkap',
    tone: 'blocked' as const,
  },
]

export const matrixCols = estimasiIndicators.map((item) => item.short)
