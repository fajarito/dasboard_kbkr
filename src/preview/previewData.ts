export type IqStatus =
  | 'simulasi'
  | 'belum'
  | 'rentang'
  | 'referensi'
  | 'rutin'
  | 'model'
  | 'penyesuaian'
  | 'validasi'

export type IqIndicator = {
  id: string
  label: string
  value: string
  status: IqStatus
  statusLabel: string
  pk25?: string
  blurb?: string
}

/** National dashboard KPI cards — values from Figma Dashboard Nasional frame. */
export const nationalIndicators: IqIndicator[] = [
  {
    id: '01',
    label: 'Demand Satisfied',
    value: '80,42%',
    status: 'simulasi',
    statusLabel: 'Data simulasi',
    pk25: '81,00–85,11%',
    blurb:
      'Persentase kebutuhan ber-KB yang terpenuhi dengan kontrasepsi modern.',
  },
  {
    id: '02',
    label: 'mCPR',
    value: '60,08%',
    status: 'simulasi',
    statusLabel: 'Data simulasi',
    pk25: '60,8%',
  },
  {
    id: '03',
    label: 'Unmet Need KB',
    value: '13,15%',
    status: 'simulasi',
    statusLabel: 'Data simulasi',
    pk25: '13,4%',
  },
  {
    id: '04',
    label: 'MKJP',
    value: '24,24%',
    status: 'simulasi',
    statusLabel: 'Data simulasi',
    pk25: '28,4%',
  },
  {
    id: '05',
    label: 'KBPP',
    value: '—',
    status: 'belum',
    statusLabel: 'Data belum tersedia',
    pk25: '35,74–40,34%',
  },
  {
    id: '06',
    label: 'KB Wil. Khusus',
    value: '—',
    status: 'belum',
    statusLabel: 'Data belum tersedia',
  },
  {
    id: '07',
    label: 'MII',
    value: '—',
    status: 'belum',
    statusLabel: 'Data belum tersedia',
    pk25: '55,9%',
  },
  {
    id: '08',
    label: 'IKP',
    value: '—',
    status: 'belum',
    statusLabel: 'Data belum tersedia',
    pk25: '57,9%',
  },
  {
    id: '09',
    label: 'KTD',
    value: '—',
    status: 'belum',
    statusLabel: 'Data belum tersedia',
    pk25: '13,9%',
  },
  {
    id: '10',
    label: 'Kehamilan 4T',
    value: '22,82–31,87%',
    status: 'rentang',
    statusLabel: 'Rentang kajian',
    pk25: '31,5%',
  },
  {
    id: '11',
    label: 'DCR',
    value: '16–18%',
    status: 'rentang',
    statusLabel: 'Rentang kajian',
    pk25: '23,9%',
  },
  {
    id: '12',
    label: 'Indeks Keterpaparan Program KBKR',
    value: '—',
    status: 'belum',
    statusLabel: 'Data belum tersedia',
    pk25: '79,07%',
  },
]

/** PK25 reference list used in Profil Wilayah / modal Pilih indikator. */
export const wilayahIndicators: IqIndicator[] = [
  {
    id: '01',
    label: 'Demand Satisfied',
    value: '—',
    status: 'belum',
    statusLabel: 'Belum tersedia',
    pk25: '81,00–85,11%',
  },
  {
    id: '02',
    label: 'Kehamilan Tidak Diinginkan',
    value: '—',
    status: 'belum',
    statusLabel: 'Belum tersedia',
    pk25: '13,9%',
  },
  {
    id: '03',
    label: 'mCPR',
    value: '—',
    status: 'belum',
    statusLabel: 'Belum tersedia',
    pk25: '60,8%',
  },
  {
    id: '04',
    label: 'Unmet Need',
    value: '—',
    status: 'belum',
    statusLabel: 'Belum tersedia',
    pk25: '13,4%',
  },
  {
    id: '05',
    label: 'PA MKJP',
    value: '—',
    status: 'belum',
    statusLabel: 'Belum tersedia',
    pk25: '28,4%',
  },
  {
    id: '06',
    label: 'Method Information Index',
    value: '—',
    status: 'belum',
    statusLabel: 'Belum tersedia',
    pk25: '55,9%',
  },
  {
    id: '07',
    label: 'Indeks Mutu Pelayanan KB',
    value: '—',
    status: 'belum',
    statusLabel: 'Belum tersedia',
    pk25: '57,9%',
  },
  {
    id: '08',
    label: 'PA Pria',
    value: '—',
    status: 'belum',
    statusLabel: 'Belum tersedia',
    pk25: '3,3%',
  },
  {
    id: '09',
    label: 'Indeks Paparan Program KB',
    value: '—',
    status: 'belum',
    statusLabel: 'Belum tersedia',
    pk25: '79,07%',
  },
  {
    id: '10',
    label: 'Discontinuation Rate',
    value: '—',
    status: 'belum',
    statusLabel: 'Belum tersedia',
    pk25: '23,9%',
  },
  {
    id: '11',
    label: 'KB Pascapersalinan',
    value: '—',
    status: 'belum',
    statusLabel: 'Belum tersedia',
    pk25: '35,74–40,34%',
  },
  {
    id: '12',
    label: 'Kehamilan Risiko 4T',
    value: '—',
    status: 'belum',
    statusLabel: 'Belum tersedia',
    pk25: '31,5%',
  },
]

export const previewNav = [
  { id: '01', label: 'Dashboard Nasional', to: '/preview' },
  { id: '02', label: 'Eksplorasi Geografis', to: '/preview/eksplorasi' },
  { id: '03', label: 'Analisis Indikator', to: '/preview/analisis' },
  { id: '04', label: 'Profil Wilayah', to: '/preview/profil' },
  { id: '05', label: 'Kualitas Data', to: '/preview/kualitas' },
] as const

export const provinceRanking = [
  { name: 'DI Yogyakarta', value: '87,2%', active: false },
  { name: 'Bali', value: '85,6%', active: false },
  { name: 'Jawa Tengah', value: '83,4%', active: false },
  { name: 'Jawa Barat', value: '81,8%', active: true },
  { name: 'Sumatera Barat', value: '79,6%', active: false },
  { name: 'Sumatera Utara', value: '78,1%', active: false },
  { name: 'Riau', value: '77,4%', active: false },
  { name: 'Aceh', value: '74,2%', active: false },
]

export const kabListJabar = [
  'Kabupaten Bogor',
  'Kabupaten Bandung',
  'Kabupaten Bekasi',
  'Kabupaten Cianjur',
  'Kabupaten Garut',
  'Kota Bandung',
  'Kota Bogor',
  'Kota Depok',
]

export const readinessCards = [
  {
    count: '0',
    label: 'indikator',
    title: 'Rutin tanpa batasan',
    tone: 'ready' as const,
  },
  {
    count: '5',
    label: 'indikator',
    title: 'Setelah penyesuaian',
    tone: 'adjust' as const,
  },
  {
    count: '5',
    label: 'indikator',
    title: 'Penggunaan terbatas',
    tone: 'limited' as const,
  },
  {
    count: '2',
    label: 'indikator',
    title: 'Tidak layak rutin resmi',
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

export const quadrantPoints = [
  { x: 48, y: 28, r: 10, tone: 'mid' },
  { x: 62, y: 18, r: 14, tone: 'high' },
  { x: 55, y: 22, r: 11, tone: 'high' },
  { x: 40, y: 32, r: 9, tone: 'low' },
  { x: 70, y: 12, r: 13, tone: 'high' },
  { x: 35, y: 24, r: 8, tone: 'mid' },
  { x: 58, y: 30, r: 12, tone: 'mid' },
  { x: 72, y: 20, r: 10, tone: 'high' },
]

export const comparisonRegions = [
  { name: 'Wilayah A', mcpr: 58, unmet: 14, demand: 82 },
  { name: 'Wilayah B', mcpr: 62, unmet: 12, demand: 86 },
  { name: 'Wilayah C', mcpr: 51, unmet: 18, demand: 74 },
  { name: 'Wilayah D', mcpr: 66, unmet: 11, demand: 88 },
  { name: 'Wilayah E', mcpr: 45, unmet: 22, demand: 68 },
]
