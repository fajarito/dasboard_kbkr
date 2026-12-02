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
  isRange?: boolean
}

/** 12 Priority Indicators — exact order, values & badges from Figma Dashboard Nasional frame. */
export const nationalIndicators: IqIndicator[] = [
  {
    id: '01',
    slug: 'demand-satisfied',
    label: 'Satisfied Demand',
    value: '80,42%',
    status: 'simulasi-blue',
    statusLabel: 'Data simulasi',
    pk25: '81,00–85,11%',
    blurb:
      'Persentase kebutuhan ber-KB yang terpenuhi dengan kontrasepsi modern.',
  },
  {
    id: '02',
    slug: 'mcpr',
    label: 'mCPR',
    value: '60,08%',
    status: 'simulasi-blue',
    statusLabel: 'Data simulasi',
    pk25: '60,8%',
    blurb:
      'Persentase pasangan usia subur yang menggunakan metode kontrasepsi modern.',
  },
  {
    id: '03',
    slug: 'unmet-need',
    label: 'Unmet Need KB',
    value: '13,15%',
    status: 'simulasi-blue',
    statusLabel: 'Data simulasi',
    pk25: '13,4%',
    blurb:
      'Persentase pasangan usia subur yang ingin menunda atau membatasi kelahiran namun tidak ber-KB.',
  },
  {
    id: '04',
    slug: 'mkjp',
    label: 'MKJP',
    value: '24,24%',
    status: 'simulasi-blue',
    statusLabel: 'Data simulasi',
    pk25: '28,4%',
    blurb:
      'Proporsi peserta KB aktif yang menggunakan Metode Kontrasepsi Jangka Panjang.',
  },
  {
    id: '05',
    slug: 'kbpp',
    label: 'KBPP',
    value: '—',
    status: 'belum',
    statusLabel: 'Data belum tersedia',
    pk25: '35,74–40,34%',
    blurb: 'Cakupan pelayanan KB pascapersalinan pada periode nifas.',
  },
  {
    id: '06',
    slug: 'kb-wilayah-khusus',
    label: 'KB Wil. Khusus',
    value: '—',
    status: 'belum',
    statusLabel: 'Data belum tersedia',
    pk25: '—',
    blurb: 'Cakupan pelayanan KB di wilayah khusus dan sasaran prioritas.',
  },
  {
    id: '07',
    slug: 'mii',
    label: 'MII',
    value: '—',
    status: 'belum',
    statusLabel: 'Data belum tersedia',
    pk25: '55,9%',
    blurb: 'Method Information Index — kualitas informasi konseling kontrasepsi.',
  },
  {
    id: '08',
    slug: 'ikp',
    label: 'IKP',
    value: '—',
    status: 'belum',
    statusLabel: 'Data belum tersedia',
    pk25: '57,9%',
    blurb: 'Indeks Kualitas Pelayanan keluarga berencana di fasilitas kesehatan.',
  },
  {
    id: '09',
    slug: 'ktd',
    label: 'KTD',
    value: '—',
    status: 'belum',
    statusLabel: 'Data belum tersedia',
    pk25: '13,9%',
    blurb: 'Persentase kehamilan yang tidak diinginkan di antara seluruh kehamilan.',
  },
  {
    id: '10',
    slug: 'kehamilan-4t',
    label: 'Kehamilan 4T',
    value: '22,82–31,87%',
    status: 'rentang',
    statusLabel: 'Rentang kajian',
    pk25: '31,5%',
    blurb: 'Proporsi kehamilan dengan risiko terlalu muda, tua, dekat, atau banyak.',
    isRange: true,
  },
  {
    id: '11',
    slug: 'dcr',
    label: 'DCR',
    value: '16–18%',
    status: 'rentang',
    statusLabel: 'Rentang kajian',
    pk25: '23,9%',
    blurb: 'Discontinuation Rate — tingkat putus pakai kontrasepsi dalam 12 bulan.',
    isRange: true,
  },
  {
    id: '12',
    slug: 'indeks-keterpaparan',
    label: 'Indeks Keterpaparan Program KBKR',
    value: '—',
    status: 'belum',
    statusLabel: 'Data belum tersedia',
    pk25: '79,07%',
    blurb: 'Tingkat keterpaparan masyarakat terhadap informasi program KBKR.',
  },
]

/** PK25 reference catalog used in Profil Wilayah (4×3) & modal Pilih indikator. */
export const wilayahIndicators: Array<{
  id: string
  slug: string
  label: string
  pk25: string
  blurb: string
}> = [
  {
    id: '01',
    slug: 'demand-satisfied',
    label: 'Demand Satisfied',
    pk25: '81,00–85,11%',
    blurb:
      'Persentase kebutuhan ber-KB yang terpenuhi dengan kontrasepsi modern.',
  },
  {
    id: '02',
    slug: 'ktd',
    label: 'Kehamilan Tidak Diinginkan',
    pk25: '13,9%',
    blurb: 'Proporsi kehamilan tidak diinginkan berdasarkan referensi PK25.',
  },
  {
    id: '03',
    slug: 'mcpr',
    label: 'mCPR',
    pk25: '60,8%',
    blurb:
      'Persentase pasangan usia subur yang menggunakan kontrasepsi modern.',
  },
  {
    id: '04',
    slug: 'unmet-need',
    label: 'Unmet Need',
    pk25: '13,4%',
    blurb: 'Kebutuhan ber-KB pasangan usia subur yang belum terpenuhi.',
  },
  {
    id: '05',
    slug: 'mkjp',
    label: 'PA MKJP',
    pk25: '28,4%',
    blurb: 'Proporsi peserta KB aktif metode kontrasepsi jangka panjang.',
  },
  {
    id: '06',
    slug: 'mii',
    label: 'Method Information Index',
    pk25: '55,9%',
    blurb: 'Kelengkapan informasi pilihan metode dan efek samping saat konseling.',
  },
  {
    id: '07',
    slug: 'impkb',
    label: 'Indeks Mutu Pelayanan KB',
    pk25: '57,9%',
    blurb: 'Indeks komposit mutu pelayanan KB di fasilitas kesehatan.',
  },
  {
    id: '08',
    slug: 'pa-pria',
    label: 'PA Pria',
    pk25: '3,3%',
    blurb: 'Partisipasi pria dalam penggunaan metode kontrasepsi modern.',
  },
  {
    id: '09',
    slug: 'ippkb',
    label: 'Indeks Paparan Program KB',
    pk25: '79,07%',
    blurb: 'Keterpaparan penduduk usia subur terhadap media dan KIE program KB.',
  },
  {
    id: '10',
    slug: 'dcr',
    label: 'Discontinuation Rate',
    pk25: '23,9%',
    blurb: 'Tingkat berhenti pakai metode kontrasepsi dalam periode 12 bulan.',
  },
  {
    id: '11',
    slug: 'kbpp',
    label: 'KB Pascapersalinan',
    pk25: '35,74–40,34%',
    blurb: 'Cakupan penggunaan kontrasepsi segera setelah persalinan.',
  },
  {
    id: '12',
    slug: 'kehamilan-4t',
    label: 'Kehamilan Risiko 4T',
    pk25: '31,5%',
    blurb: 'Proporsi kehamilan berisiko terlalu muda, tua, dekat, atau banyak.',
  },
]

export const previewNav = [
  { id: '01', label: 'Dashboard Nasional', to: '/preview' },
  { id: '02', label: 'Eksplorasi Geografis', to: '/preview/eksplorasi' },
  { id: '03', label: 'Analisis Indikator', to: '/preview/analisis' },
  { id: '04', label: 'Profil Wilayah', to: '/preview/profil' },
  { id: '05', label: 'Kualitas Data', to: '/preview/kualitas' },
] as const

export type SimulatedProvince = {
  code: number
  name: string
  demandSatisfied: number
  mcpr: number
  unmetNeed: number
  mkjp: number
}

/** 38 provinces with simulated values matching Figma rankings (DIY 87,2% ... Jawa Barat 81,8% ... Aceh 74,2%). */
export const simulatedProvinces: SimulatedProvince[] = [
  { code: 34, name: 'DI Yogyakarta', demandSatisfied: 87.2, mcpr: 67.4, unmetNeed: 9.8, mkjp: 36.2 },
  { code: 51, name: 'Bali', demandSatisfied: 85.6, mcpr: 66.1, unmetNeed: 10.6, mkjp: 39.4 },
  { code: 33, name: 'Jawa Tengah', demandSatisfied: 83.4, mcpr: 64.2, unmetNeed: 11.4, mkjp: 28.9 },
  { code: 32, name: 'Jawa Barat', demandSatisfied: 81.8, mcpr: 62.5, unmetNeed: 12.1, mkjp: 24.8 },
  { code: 35, name: 'Jawa Timur', demandSatisfied: 81.1, mcpr: 63.0, unmetNeed: 12.4, mkjp: 27.6 },
  { code: 13, name: 'Sumatera Barat', demandSatisfied: 79.6, mcpr: 58.9, unmetNeed: 13.8, mkjp: 26.1 },
  { code: 18, name: 'Lampung', demandSatisfied: 79.2, mcpr: 61.8, unmetNeed: 12.9, mkjp: 24.2 },
  { code: 17, name: 'Bengkulu', demandSatisfied: 78.8, mcpr: 62.1, unmetNeed: 13.1, mkjp: 25.5 },
  { code: 63, name: 'Kalimantan Selatan', demandSatisfied: 78.5, mcpr: 61.2, unmetNeed: 13.4, mkjp: 20.1 },
  { code: 12, name: 'Sumatera Utara', demandSatisfied: 78.1, mcpr: 56.8, unmetNeed: 14.5, mkjp: 22.8 },
  { code: 71, name: 'Sulawesi Utara', demandSatisfied: 77.9, mcpr: 60.4, unmetNeed: 13.7, mkjp: 29.3 },
  { code: 15, name: 'Jambi', demandSatisfied: 77.6, mcpr: 61.5, unmetNeed: 13.2, mkjp: 22.0 },
  { code: 14, name: 'Riau', demandSatisfied: 77.4, mcpr: 57.9, unmetNeed: 14.1, mkjp: 21.4 },
  { code: 16, name: 'Sumatera Selatan', demandSatisfied: 77.1, mcpr: 60.1, unmetNeed: 13.9, mkjp: 23.1 },
  { code: 36, name: 'Banten', demandSatisfied: 76.8, mcpr: 58.7, unmetNeed: 14.3, mkjp: 20.8 },
  { code: 31, name: 'DKI Jakarta', demandSatisfied: 76.5, mcpr: 56.4, unmetNeed: 14.8, mkjp: 27.9 },
  { code: 19, name: 'Kep. Bangka Belitung', demandSatisfied: 76.2, mcpr: 60.8, unmetNeed: 13.6, mkjp: 21.7 },
  { code: 62, name: 'Kalimantan Tengah', demandSatisfied: 75.9, mcpr: 61.0, unmetNeed: 13.9, mkjp: 19.6 },
  { code: 64, name: 'Kalimantan Timur', demandSatisfied: 75.6, mcpr: 57.5, unmetNeed: 14.6, mkjp: 24.5 },
  { code: 75, name: 'Gorontalo', demandSatisfied: 75.3, mcpr: 59.8, unmetNeed: 14.2, mkjp: 28.4 },
  { code: 61, name: 'Kalimantan Barat', demandSatisfied: 75.0, mcpr: 58.3, unmetNeed: 14.9, mkjp: 20.4 },
  { code: 21, name: 'Kepulauan Riau', demandSatisfied: 74.8, mcpr: 55.9, unmetNeed: 15.1, mkjp: 23.8 },
  { code: 52, name: 'Nusa Tenggara Barat', demandSatisfied: 74.5, mcpr: 56.2, unmetNeed: 15.4, mkjp: 31.2 },
  { code: 11, name: 'Aceh', demandSatisfied: 74.2, mcpr: 53.8, unmetNeed: 16.2, mkjp: 19.8 },
  { code: 72, name: 'Sulawesi Tengah', demandSatisfied: 73.6, mcpr: 57.1, unmetNeed: 15.6, mkjp: 25.1 },
  { code: 73, name: 'Sulawesi Selatan', demandSatisfied: 73.1, mcpr: 55.4, unmetNeed: 16.1, mkjp: 24.0 },
  { code: 65, name: 'Kalimantan Utara', demandSatisfied: 72.8, mcpr: 56.0, unmetNeed: 15.9, mkjp: 21.9 },
  { code: 74, name: 'Sulawesi Tenggara', demandSatisfied: 71.9, mcpr: 54.6, unmetNeed: 16.8, mkjp: 23.6 },
  { code: 76, name: 'Sulawesi Barat', demandSatisfied: 70.4, mcpr: 53.2, unmetNeed: 17.5, mkjp: 22.3 },
  { code: 53, name: 'Nusa Tenggara Timur', demandSatisfied: 68.7, mcpr: 49.5, unmetNeed: 18.9, mkjp: 33.4 },
  { code: 82, name: 'Maluku Utara', demandSatisfied: 67.2, mcpr: 48.1, unmetNeed: 19.4, mkjp: 20.6 },
  { code: 81, name: 'Maluku', demandSatisfied: 65.8, mcpr: 46.9, unmetNeed: 20.2, mkjp: 21.1 },
  { code: 92, name: 'Papua Barat', demandSatisfied: 61.4, mcpr: 41.2, unmetNeed: 22.8, mkjp: 18.4 },
  { code: 91, name: 'Papua', demandSatisfied: 58.9, mcpr: 38.6, unmetNeed: 24.1, mkjp: 16.7 },
  { code: 93, name: 'Papua Selatan', demandSatisfied: 57.2, mcpr: 37.4, unmetNeed: 24.9, mkjp: 15.8 },
  { code: 94, name: 'Papua Tengah', demandSatisfied: 54.6, mcpr: 35.1, unmetNeed: 26.2, mkjp: 14.2 },
  { code: 95, name: 'Papua Pegunungan', demandSatisfied: 52.3, mcpr: 32.8, unmetNeed: 27.5, mkjp: 13.5 },
  { code: 96, name: 'Papua Barat Daya', demandSatisfied: 59.8, mcpr: 39.7, unmetNeed: 23.4, mkjp: 17.1 },
]

export function formatPctComma(value: number): string {
  return `${value.toFixed(1).replace('.', ',')}%`
}

export const kabListJabar = [
  'Kabupaten Bogor',
  'Kabupaten Bandung',
  'Kabupaten Bekasi',
  'Kabupaten Cianjur',
  'Kabupaten Garut',
  'Kabupaten Sukabumi',
  'Kabupaten Tasikmalaya',
  'Kabupaten Cirebon',
  'Kabupaten Karawang',
  'Kabupaten Indramayu',
  'Kabupaten Subang',
  'Kabupaten Majalengka',
  'Kabupaten Sumedang',
  'Kabupaten Kuningan',
  'Kabupaten Ciamis',
  'Kabupaten Purwakarta',
  'Kabupaten Bandung Barat',
  'Kabupaten Pangandaran',
  'Kota Bandung',
  'Kota Bogor',
  'Kota Depok',
  'Kota Bekasi',
  'Kota Cimahi',
  'Kota Cirebon',
  'Kota Sukabumi',
  'Kota Tasikmalaya',
  'Kota Banjar',
]

export const readinessCards = [
  {
    count: '0',
    label: 'indikator',
    title: 'Rutin tanpa batasan',
    desc: 'Siap untuk pelaporan rutin',
    tone: 'ready' as const,
  },
  {
    count: '5',
    label: 'indikator',
    title: 'Setelah penyesuaian',
    desc: 'Perlu koreksi definisi/penyebut',
    tone: 'adjust' as const,
  },
  {
    count: '5',
    label: 'indikator',
    title: 'Penggunaan terbatas',
    desc: 'Interpretasi dengan catatan',
    tone: 'limited' as const,
  },
  {
    count: '2',
    label: 'indikator',
    title: 'Tidak layak rutin resmi',
    desc: 'Gunakan sebagai informasi pelengkap',
    tone: 'blocked' as const,
  },
]

export const matrixRows = [
  {
    wilayah: 'Jawa Barat',
    cells: ['L', '!', 'L', 'L', '!', '—', 'L', '!', 'L', '—', '!', 'L'],
  },
  {
    wilayah: 'Jawa Tengah',
    cells: ['L', 'L', 'L', '!', 'L', 'L', '!', 'L', 'L', '!', 'L', '!'],
  },
  {
    wilayah: 'Jawa Timur',
    cells: ['L', 'L', '!', 'L', 'L', '!', 'L', 'L', '!', 'L', 'L', 'L'],
  },
  {
    wilayah: 'DI Yogyakarta',
    cells: ['L', 'L', 'L', 'L', 'L', 'L', 'L', '!', 'L', 'L', 'L', 'L'],
  },
  {
    wilayah: 'Bali',
    cells: ['L', '!', 'L', 'L', 'L', 'L', '!', 'L', 'L', '—', 'L', '!'],
  },
]

export const matrixCols = [
  'DS',
  'KTD',
  'mCPR',
  'UN',
  'MKJP',
  'MII',
  'IMPKB',
  'PA Pria',
  'IPPKB',
  'DR',
  'KBPP',
  '4T',
]

/** Bubble points for Analisis Kuadran Wilayah (X: mCPR 0–100%, Y: Unmet Need 0–40%). */
export const quadrantPoints: Array<{
  name: string
  mcpr: number
  unmet: number
  ds: number
  r: number
  tier: 'low' | 'mid' | 'high'
}> = [
  { name: 'DI Yogyakarta', mcpr: 67.4, unmet: 9.8, ds: 87.2, r: 8, tier: 'high' },
  { name: 'Bali', mcpr: 66.1, unmet: 10.6, ds: 85.6, r: 7, tier: 'high' },
  { name: 'Jawa Tengah', mcpr: 64.2, unmet: 11.4, ds: 83.4, r: 12, tier: 'high' },
  { name: 'Jawa Timur', mcpr: 63.0, unmet: 12.4, ds: 81.1, r: 13, tier: 'high' },
  { name: 'Jawa Barat', mcpr: 62.5, unmet: 12.1, ds: 81.8, r: 14, tier: 'high' },
  { name: 'Lampung', mcpr: 61.8, unmet: 12.9, ds: 79.2, r: 8, tier: 'high' },
  { name: 'Bengkulu', mcpr: 62.1, unmet: 13.1, ds: 78.8, r: 6, tier: 'high' },
  { name: 'Kalimantan Selatan', mcpr: 61.2, unmet: 13.4, ds: 78.5, r: 7, tier: 'mid' },
  { name: 'Jambi', mcpr: 61.5, unmet: 14.8, ds: 77.6, r: 6, tier: 'mid' },
  { name: 'Sumatera Selatan', mcpr: 60.4, unmet: 15.5, ds: 77.1, r: 9, tier: 'mid' },
  { name: 'Sumatera Barat', mcpr: 58.9, unmet: 13.8, ds: 79.6, r: 7, tier: 'mid' },
  { name: 'Banten', mcpr: 58.7, unmet: 16.3, ds: 76.8, r: 10, tier: 'mid' },
  { name: 'Riau', mcpr: 57.9, unmet: 14.1, ds: 77.4, r: 8, tier: 'mid' },
  { name: 'DKI Jakarta', mcpr: 56.4, unmet: 14.8, ds: 76.5, r: 10, tier: 'mid' },
  { name: 'Sumatera Utara', mcpr: 56.8, unmet: 17.5, ds: 78.1, r: 11, tier: 'mid' },
  { name: 'Sulawesi Selatan', mcpr: 55.4, unmet: 18.1, ds: 73.1, r: 9, tier: 'mid' },
  { name: 'Aceh', mcpr: 53.8, unmet: 19.2, ds: 74.2, r: 8, tier: 'mid' },
  { name: 'Nusa Tenggara Timur', mcpr: 49.5, unmet: 22.9, ds: 68.7, r: 8, tier: 'low' },
  { name: 'Maluku', mcpr: 46.9, unmet: 24.2, ds: 65.8, r: 6, tier: 'low' },
  { name: 'Papua Barat', mcpr: 41.2, unmet: 27.8, ds: 61.4, r: 6, tier: 'low' },
  { name: 'Papua', mcpr: 38.6, unmet: 31.1, ds: 58.9, r: 7, tier: 'low' },
  { name: 'Papua Pegunungan', mcpr: 32.8, unmet: 34.5, ds: 52.3, r: 6, tier: 'low' },
  { name: 'Wilayah Ilustrasi X', mcpr: 52.0, unmet: 10.5, ds: 80.1, r: 7, tier: 'high' },
]

export const comparisonRegions = [
  { name: 'Wilayah A', unmet: 11.2, mcpr: 65.4, demand: 85.4 },
  { name: 'Wilayah B', unmet: 12.8, mcpr: 61.8, demand: 82.8 },
  { name: 'Wilayah C', unmet: 15.1, mcpr: 56.2, demand: 78.8 },
  { name: 'Wilayah D', unmet: 17.6, mcpr: 51.4, demand: 74.5 },
  { name: 'Wilayah E', unmet: 21.4, mcpr: 44.0, demand: 67.3 },
]
