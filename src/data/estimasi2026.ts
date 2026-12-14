import raw from './estimasi2026.json'

export type TrendGrain = 'yearly' | 'window'

export type EstimasiIndicator = {
  id: string
  slug: string
  label: string
  short: string
  sheet: string
  caption: string
  higherIsBetter: boolean
  sigaWindowKind: 'pct' | 'count' | 'not-indicator'
  national: {
    status: string
    pk: Record<string, number | null>
    sigaWindows: Record<string, number | null>
    nilai2026: number | null
    kabWithEstimate: number
    sheet: string
  }
}

export type EstimasiProvince = {
  code: number
  name: string
  slug: string
  nilai2026: Record<string, number | null>
  pk2025: Record<string, number | null>
}

export type EstimasiKabupaten = {
  kode: string
  nama: string
  provinsi: string
  provinsiCode: number
  provinsiSlug: string
  slug: string
  nilai2026: Record<string, number | null>
  pk2025: Record<string, number | null>
  pkYears: Record<string, Record<string, number | null>>
  sigaWindows: Record<string, Record<string, number | null>>
  yankbWindows: Record<string, Record<string, number | null>>
}

export type WilayahSelection =
  | { level: 'nasional'; label: 'Nasional' }
  | {
      level: 'provinsi'
      label: string
      province: EstimasiProvince
    }
  | {
      level: 'kabupaten'
      label: string
      province: EstimasiProvince
      kabupaten: EstimasiKabupaten
    }

type EstimasiFile = {
  sourceFile: string
  period: string
  kabupatenCount: number
  provinceCount: number
  indicators: EstimasiIndicator[]
  provinces: EstimasiProvince[]
  kabupaten: EstimasiKabupaten[]
}

export const estimasi2026 = raw as EstimasiFile

export const ESTIMASI_PERIOD = estimasi2026.period

export const estimasiIndicators = estimasi2026.indicators

export const estimasiProvinces = estimasi2026.provinces

export const estimasiKabupaten = estimasi2026.kabupaten

const provinceBySlug = new Map(estimasiProvinces.map((p) => [p.slug, p]))
const provinceByCode = new Map(estimasiProvinces.map((p) => [p.code, p]))
const kabByProvSlug = new Map<string, EstimasiKabupaten[]>()

for (const kab of estimasiKabupaten) {
  const list = kabByProvSlug.get(kab.provinsiSlug) ?? []
  list.push(kab)
  kabByProvSlug.set(kab.provinsiSlug, list)
}

export function formatEstimasiPct(value: number | null | undefined): string {
  if (value == null || !Number.isFinite(value)) return '—'
  const digits = Math.abs(value) < 10 ? 2 : 1
  return `${value.toFixed(digits).replace('.', ',')}%`
}

export function indicatorBySlug(slug: string): EstimasiIndicator {
  return (
    estimasiIndicators.find((item) => item.slug === slug) ?? estimasiIndicators[0]
  )
}

export function provinceByWilayahSlug(slug: string): EstimasiProvince | undefined {
  return provinceBySlug.get(slug)
}

export function provinceByWilayahCode(code: number): EstimasiProvince | undefined {
  return provinceByCode.get(code)
}

export function kabupatenInProvince(provinsiSlug: string): EstimasiKabupaten[] {
  return kabByProvSlug.get(provinsiSlug) ?? []
}

export function kabupatenBySlug(
  provinsiSlug: string,
  kabSlug: string,
): EstimasiKabupaten | undefined {
  return kabupatenInProvince(provinsiSlug).find((kab) => kab.slug === kabSlug)
}

export function displayKabName(kab: EstimasiKabupaten): string {
  if (/^(kota|adm\.)/i.test(kab.nama)) return kab.nama
  return `Kabupaten ${kab.nama}`
}

export function statusChipFor(indicator: EstimasiIndicator, value: number | null) {
  if (value == null) {
    return { status: 'belum' as const, label: 'Data belum tersedia' }
  }
  const status = indicator.national.status.toLowerCase()
  if (status.includes('rutin')) {
    return { status: 'rutin' as const, label: 'Nilai rutin SIGA' }
  }
  if (status.includes('teruji') && !status.includes('belum')) {
    return { status: 'model' as const, label: 'Estimasi teruji' }
  }
  return { status: 'penyesuaian' as const, label: 'Estimasi belum teruji' }
}

export function pk25Label(indicator: EstimasiIndicator): string {
  return formatEstimasiPct(indicator.national.pk['2025'] ?? null)
}

export function valueForWilayah(
  slug: string,
  wilayah: WilayahSelection,
): number | null {
  if (wilayah.level === 'nasional') {
    return indicatorBySlug(slug).national.nilai2026
  }
  if (wilayah.level === 'provinsi') {
    return wilayah.province.nilai2026[slug] ?? null
  }
  return wilayah.kabupaten.nilai2026[slug] ?? null
}

export function pk2025ForWilayah(
  slug: string,
  wilayah: WilayahSelection,
): number | null {
  if (wilayah.level === 'nasional') {
    return indicatorBySlug(slug).national.pk['2025'] ?? null
  }
  if (wilayah.level === 'provinsi') {
    return wilayah.province.pk2025[slug] ?? null
  }
  const history = wilayah.kabupaten.pkYears[slug]?.['2025']
  if (history != null) return history
  return wilayah.kabupaten.pk2025[slug] ?? null
}

export function pkYearForWilayah(
  slug: string,
  wilayah: WilayahSelection,
  year: string,
): number | null {
  if (year === '2025') return pk2025ForWilayah(slug, wilayah)
  if (wilayah.level === 'nasional') {
    return indicatorBySlug(slug).national.pk[year] ?? null
  }
  if (wilayah.level === 'kabupaten') {
    return wilayah.kabupaten.pkYears[slug]?.[year] ?? null
  }
  return null
}

export type IndicatorYoy = {
  current: number
  previous: number
  previousYear: string
  delta: number
  direction: 'up' | 'down' | 'flat'
}

/**
 * Year-on-year change using only workbook figures already stored in the app.
 * 2026 cards compare against PK 2025 when that previous-year value exists.
 * PK 2025 cards compare against PK 2024 when that year is in the file.
 * Missing previous year or current value returns null — no invented change.
 */
export function yoyChangeForWilayah(
  slug: string,
  wilayah: WilayahSelection,
  periode: string = 'Data Model',
): IndicatorYoy | null {
  const showingPk2025 = periode === 'PK 2025'
  const current = showingPk2025
    ? pk2025ForWilayah(slug, wilayah)
    : valueForWilayah(slug, wilayah)
  if (current == null || !Number.isFinite(current)) return null

  const previousYear = showingPk2025 ? '2024' : '2025'
  const previous = pkYearForWilayah(slug, wilayah, previousYear)
  if (previous == null || !Number.isFinite(previous)) return null

  const delta = current - previous
  const direction =
    Math.abs(delta) < 1e-9 ? 'flat' : delta > 0 ? 'up' : 'down'
  return { current, previous, previousYear, delta, direction }
}

export function formatYoyDelta(delta: number): string {
  const abs = Math.abs(delta)
  const digits = abs < 10 ? 2 : 1
  const rounded = Number(abs.toFixed(digits))
  const body = rounded.toFixed(digits).replace('.', ',')
  if (rounded === 0) return '0,00'
  return `${delta > 0 ? '+' : '−'}${body}`
}

export function parseWilayahLabel(label: string): WilayahSelection {
  if (!label || label === 'Nasional' || label.startsWith('Nasional')) {
    return { level: 'nasional', label: 'Nasional' }
  }
  const province = estimasiProvinces.find(
    (p) => p.name === label || p.slug === label,
  )
  if (province) {
    return { level: 'provinsi', label: province.name, province }
  }
  for (const kab of estimasiKabupaten) {
    const display = displayKabName(kab)
    if (
      label === display ||
      label === kab.nama ||
      label === `${kab.nama}, ${kab.provinsi}` ||
      label === `${display}, ${kab.provinsi}`
    ) {
      const province = provinceByWilayahSlug(kab.provinsiSlug)!
      return {
        level: 'kabupaten',
        label: display,
        province,
        kabupaten: kab,
      }
    }
  }
  return { level: 'nasional', label: 'Nasional' }
}

export function wilayahFromParams(
  provinsiSlug?: string,
  kabSlug?: string,
): WilayahSelection {
  if (!provinsiSlug) return { level: 'nasional', label: 'Nasional' }
  const province = provinceByWilayahSlug(provinsiSlug)
  if (!province) return { level: 'nasional', label: 'Nasional' }
  if (!kabSlug) {
    return { level: 'provinsi', label: province.name, province }
  }
  const kabupaten = kabupatenBySlug(provinsiSlug, kabSlug)
  if (!kabupaten) {
    return { level: 'provinsi', label: province.name, province }
  }
  return {
    level: 'kabupaten',
    label: displayKabName(kabupaten),
    province,
    kabupaten,
  }
}

export type TrendPoint = {
  period: string
  value: number
}

export function trendForIndicator(
  slug: string,
  wilayah: WilayahSelection,
): { grain: TrendGrain; points: TrendPoint[]; caption: string } {
  const indicator = indicatorBySlug(slug)
  const pkYears = ['2021', '2022', '2023', '2024', '2025'] as const

  if (wilayah.level === 'nasional') {
    const yearly: TrendPoint[] = []
    for (const year of pkYears) {
      const value = indicator.national.pk[year]
      if (value != null) yearly.push({ period: year, value })
    }

    if (indicator.national.nilai2026 != null) {
      yearly.push({ period: '2026', value: indicator.national.nilai2026 })
    }

    if (yearly.length >= 2) {
      return {
        grain: 'yearly',
        points: yearly,
        caption: `${indicator.caption} • seri tahunan PK + estimasi 2026`,
      }
    }

    const windows = Object.entries(indicator.national.sigaWindows)
      .filter(([, value]) => value != null && indicator.sigaWindowKind === 'pct')
      .map(([period, value]) => ({ period, value: value as number }))
    if (indicator.national.nilai2026 != null) {
      windows.push({ period: '2026', value: indicator.national.nilai2026 })
    }
    return {
      grain: 'window',
      points: windows,
      caption: `${indicator.caption} • jendela observasi SIGA + estimasi 2026`,
    }
  }

  if (wilayah.level === 'kabupaten') {
    const kab = wilayah.kabupaten
    const history = kab.pkYears[slug]
    const yearly: TrendPoint[] = []
    if (history) {
      for (const year of pkYears) {
        const value = history[year]
        if (value != null) yearly.push({ period: year, value })
      }
    } else if (kab.pk2025[slug] != null) {
      yearly.push({ period: 'PK 2025', value: kab.pk2025[slug] as number })
    }
    if (kab.nilai2026[slug] != null) {
      yearly.push({ period: '2026', value: kab.nilai2026[slug] as number })
    }
    if (yearly.length >= 2) {
      return {
        grain: 'yearly',
        points: yearly,
        caption: `${indicator.caption} • seri tahunan kabupaten/kota`,
      }
    }

    const siga = kab.sigaWindows[slug]
    const yankb = kab.yankbWindows[slug]
    const windows: TrendPoint[] = []
    if (siga && indicator.sigaWindowKind === 'pct') {
      for (const [period, value] of Object.entries(siga)) {
        if (value != null) windows.push({ period, value })
      }
    }
    if (yankb) {
      for (const [period, value] of Object.entries(yankb)) {
        if (value != null) windows.push({ period, value })
      }
    }
    if (kab.nilai2026[slug] != null) {
      windows.push({ period: '2026', value: kab.nilai2026[slug] as number })
    }
    return {
      grain: 'window',
      points: windows,
      caption: `${indicator.caption} • jendela observasi kabupaten/kota`,
    }
  }

  const yearly: TrendPoint[] = []
  const pk = wilayah.province.pk2025[slug]
  const nilai = wilayah.province.nilai2026[slug]
  if (pk != null) yearly.push({ period: 'PK 2025', value: pk })
  if (nilai != null) yearly.push({ period: '2026', value: nilai })
  return {
    grain: 'yearly',
    points: yearly,
    caption: `${indicator.caption} • PK 2025 dan estimasi 2026 provinsi`,
  }
}

export function mapValuesForIndicator(
  slug: string,
  wilayah: WilayahSelection,
): {
  valuesByCode: Record<number, number>
  nameByCode: Record<number, string>
  selectedCode: number | null
} {
  const valuesByCode: Record<number, number> = {}
  const nameByCode: Record<number, string> = {}
  for (const province of estimasiProvinces) {
    nameByCode[province.code] = province.name
    const value = province.nilai2026[slug]
    if (value != null) valuesByCode[province.code] = value
  }
  const selectedCode =
    wilayah.level === 'nasional' ? null : wilayah.province.code
  return { valuesByCode, nameByCode, selectedCode }
}

export function rankedRegions(
  slug: string,
  wilayah: WilayahSelection,
  direction: 'desc' | 'asc' = 'desc',
): Array<{ key: string; name: string; value: number | null; href?: string }> {
  const rows =
    wilayah.level === 'nasional'
      ? estimasiProvinces.map((p) => ({
          key: p.slug,
          name: p.name,
          value: p.nilai2026[slug] ?? null,
          href: `/profil/${p.slug}`,
        }))
      : kabupatenInProvince(wilayah.province.slug).map((kab) => ({
          key: kab.kode,
          name: displayKabName(kab),
          value: kab.nilai2026[slug] ?? null,
          href: `/profil/${kab.provinsiSlug}/${kab.slug}`,
        }))

  return [...rows].sort((a, b) => {
    if (a.value == null && b.value == null) return a.name.localeCompare(b.name)
    if (a.value == null) return 1
    if (b.value == null) return -1
    return direction === 'desc' ? b.value - a.value : a.value - b.value
  })
}

export function quadrantRegions(wilayah: WilayahSelection) {
  if (wilayah.level === 'nasional') {
    return estimasiProvinces
      .map((p) => ({
        name: p.name,
        mcpr: p.nilai2026.mcpr,
        unmet: p.nilai2026['unmet-need'],
        ds: p.nilai2026['demand-satisfied'],
      }))
      .filter(
        (p) => p.mcpr != null && p.unmet != null && p.ds != null,
      ) as Array<{ name: string; mcpr: number; unmet: number; ds: number }>
  }

  return kabupatenInProvince(wilayah.province.slug)
    .map((kab) => ({
      name: displayKabName(kab),
      mcpr: kab.nilai2026.mcpr,
      unmet: kab.nilai2026['unmet-need'],
      ds: kab.nilai2026['demand-satisfied'],
    }))
    .filter(
      (p) => p.mcpr != null && p.unmet != null && p.ds != null,
    ) as Array<{ name: string; mcpr: number; unmet: number; ds: number }>
}
