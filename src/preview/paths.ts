export const homePath = '/'
export const eksplorasiPath = '/eksplorasi'
export const analisisPath = '/analisis'
export const profilPath = '/profil'
export const kualitasPath = '/kualitas'
export const klasikPath = '/klasik'

export function eksplorasiProvinsiPath(slug: string) {
  return `${eksplorasiPath}/${slug}`
}

export function profilProvinsiPath(slug: string) {
  return `${profilPath}/${slug}`
}

export function profilKabupatenPath(provinsiSlug: string, kabSlug: string) {
  return `${profilPath}/${provinsiSlug}/${kabSlug}`
}
