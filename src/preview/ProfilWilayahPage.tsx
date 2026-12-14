import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  displayKabName,
  estimasiIndicators,
  estimasiProvinces,
  formatEstimasiPct,
  kabupatenInProvince,
  provinceByWilayahSlug,
  trendForIndicator,
  wilayahFromParams,
  yoyChangeForWilayah,
} from '../data/estimasi2026'
import { wilayahIndicators } from './previewData'
import { PreviewShell } from './PreviewShell'
import {
  eksplorasiProvinsiPath,
  homePath,
  profilKabupatenPath,
  profilProvinsiPath,
} from './paths'
import { TrendPlot } from './TrendPlot'
import { Card, StatusChip, YoyChange } from './ui'

const DEFAULT_PROVINCE = 'jawa-barat'

export function ProfilWilayahPage() {
  const { provinsiSlug, kabupatenSlug } = useParams()
  const navigate = useNavigate()
  const province =
    provinceByWilayahSlug(provinsiSlug ?? DEFAULT_PROVINCE) ??
    provinceByWilayahSlug(DEFAULT_PROVINCE)!
  const wilayah = wilayahFromParams(province.slug, kabupatenSlug)
  const isKab = wilayah.level === 'kabupaten'
  const kabList = kabupatenInProvince(province.slug)
  const kab = isKab ? wilayah.kabupaten : null

  const heroStats = [
    {
      slug: 'demand-satisfied',
      label: 'Demand Satisfied',
      value: formatEstimasiPct(
        isKab
          ? kab?.nilai2026['demand-satisfied']
          : province.nilai2026['demand-satisfied'],
      ),
      yoy: yoyChangeForWilayah('demand-satisfied', wilayah),
      note: '2026',
    },
    {
      slug: 'mcpr',
      label: 'mCPR',
      value: formatEstimasiPct(
        isKab ? kab?.nilai2026.mcpr : province.nilai2026.mcpr,
      ),
      yoy: yoyChangeForWilayah('mcpr', wilayah),
      note: '2026',
    },
    {
      slug: 'unmet-need',
      label: 'Unmet Need',
      value: formatEstimasiPct(
        isKab ? kab?.nilai2026['unmet-need'] : province.nilai2026['unmet-need'],
      ),
      yoy: yoyChangeForWilayah('unmet-need', wilayah),
      note: '2026',
    },
    {
      slug: 'wilayah',
      label: isKab ? 'Kode wilayah' : 'Kabupaten/kota',
      value: isKab ? (kab?.kode ?? '—') : String(kabList.length),
      yoy: null,
      note: isKab ? 'Kode kabupaten/kota' : 'Wilayah administratif',
    },
  ]

  const comparisonLevels = [
    ...(isKab && kab
      ? [
          {
            tier: 'Kabupaten/kota ini',
            name: displayKabName(kab),
            mcpr: formatEstimasiPct(kab.nilai2026.mcpr),
            unmet: formatEstimasiPct(kab.nilai2026['unmet-need']),
            demand: formatEstimasiPct(kab.nilai2026['demand-satisfied']),
            available: kab.nilai2026.mcpr != null,
            highlight: false,
          },
        ]
      : []),
    {
      tier: isKab ? 'Provinsi induk' : 'Provinsi ini',
      name: province.name,
      mcpr: formatEstimasiPct(province.nilai2026.mcpr),
      unmet: formatEstimasiPct(province.nilai2026['unmet-need']),
      demand: formatEstimasiPct(province.nilai2026['demand-satisfied']),
      available: province.nilai2026.mcpr != null,
      highlight: false,
    },
    {
      tier: 'Referensi nasional',
      name: 'Nasional (estimasi 2026)',
      mcpr: formatEstimasiPct(
        estimasiIndicators.find((i) => i.slug === 'mcpr')?.national.nilai2026,
      ),
      unmet: formatEstimasiPct(
        estimasiIndicators.find((i) => i.slug === 'unmet-need')?.national
          .nilai2026,
      ),
      demand: formatEstimasiPct(
        estimasiIndicators.find((i) => i.slug === 'demand-satisfied')?.national
          .nilai2026,
      ),
      available: true,
      highlight: true,
    },
  ]

  const trendSeries = ['mcpr', 'unmet-need', 'demand-satisfied'].map((slug) => {
    const trend = trendForIndicator(slug, wilayah)
    return {
      key: slug,
      label: wilayahIndicators.find((item) => item.slug === slug)?.label ?? slug,
      points: trend.points,
      grain: trend.grain,
      caption: trend.caption,
    }
  })
  const trendGrain = trendSeries.some((s) => s.grain === 'window')
    ? 'window'
    : 'yearly'

  return (
    <PreviewShell>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-[11.5px] text-slate-500">
          <Link to={homePath} className="hover:text-iq-blue hover:underline">
            Indonesia
          </Link>
          <span className="text-slate-300">›</span>
          {isKab ? (
            <>
              <Link
                to={profilProvinsiPath(province.slug)}
                className="hover:text-iq-blue hover:underline"
              >
                {province.name}
              </Link>
              <span className="text-slate-300">›</span>
              <span className="font-semibold text-iq-navy">
                {kab ? displayKabName(kab) : kabupatenSlug}
              </span>
            </>
          ) : (
            <span className="font-semibold text-iq-navy">{province.name}</span>
          )}
        </div>

        <div className="inline-flex rounded-[9px] border border-iq-line bg-white p-1 text-[11.5px] font-semibold">
          <select
            value={province.slug}
            onChange={(e) => navigate(profilProvinsiPath(e.target.value))}
            className="rounded-[7px] bg-transparent px-2 py-1 text-[11.5px] font-semibold text-iq-navy outline-none"
          >
            {estimasiProvinces.map((opt) => (
              <option key={opt.slug} value={opt.slug}>
                Provinsi: {opt.name}
              </option>
            ))}
          </select>
          {isKab ? (
            <span className="rounded-[7px] bg-iq-navy px-3 py-1 text-white">
              {kab ? displayKabName(kab) : 'Kabupaten/kota'}
            </span>
          ) : null}
        </div>
      </div>

      <section className="overflow-hidden rounded-[12px] bg-iq-navy text-white shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4 px-6 pt-5 pb-4">
          <div>
            <p className="text-[10px] font-bold tracking-[0.14em] text-[#7ab8ee] uppercase">
              {isKab ? 'Profil kabupaten/kota' : 'Profil provinsi'}
            </p>
            <h1 className="mt-1 text-[26px] leading-tight font-extrabold tracking-tight text-white">
              {isKab && kab ? displayKabName(kab) : province.name}
            </h1>
            <p className="mt-1 text-[12px] text-slate-300/90">
              {isKab && kab
                ? `${province.name} • Kode wilayah ${kab.kode} • Estimasi 2026`
                : `Kode wilayah ${province.code} • ${kabList.length} kabupaten/kota • Estimasi 2026`}
            </p>
          </div>
          <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-slate-200">
            Estimasi 2026
          </span>
        </div>

        <div className="grid grid-cols-2 divide-y divide-white/10 border-t border-white/10 bg-iq-navy-deep/75 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {heroStats.map((stat) => (
            <div key={stat.label} className="px-6 py-4">
              <p className="text-[10.5px] font-medium text-slate-300/80">
                {stat.label}
              </p>
              <p className="mt-1 text-[22px] font-extrabold text-white tabular-nums">
                {stat.value}
              </p>
              {stat.yoy ? (
                <YoyChange yoy={stat.yoy} onDark />
              ) : (
                <p className="mt-0.5 text-[10.5px] text-slate-400">{stat.note}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-[15.5px] font-bold text-iq-navy">
              12 indikator wilayah
            </h2>
            <p className="mt-0.5 text-[11.5px] text-slate-400">
              Nilai Hasil Pemodelan 2026 dibandingkan terhadap tolok ukur Nasional PK25
            </p>
          </div>
          <StatusChip status="model" label="Estimasi 2026" />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {wilayahIndicators.map((ind) => {
            const value = isKab
              ? (kab?.nilai2026[ind.slug] ?? null)
              : (province.nilai2026[ind.slug] ?? null)
            const yoy = yoyChangeForWilayah(ind.slug, wilayah)
            return (
              <Card key={ind.id} className="flex flex-col justify-between p-4!">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold tracking-[0.08em] text-slate-400">
                      {ind.id}
                    </span>
                    <span className="text-[10px] font-medium text-slate-400">
                      {isKab && kab ? displayKabName(kab) : province.name}
                    </span>
                  </div>
                  <p className="mt-1.5 min-h-[34px] text-[12.5px] leading-snug font-semibold text-iq-navy">
                    {ind.label}
                  </p>

                  <div className="mt-3">
                    <p
                      className={`text-[24px] leading-none font-extrabold tabular-nums ${
                        value == null ? 'text-slate-300' : 'text-iq-navy'
                      }`}
                    >
                      {formatEstimasiPct(value)}
                    </p>
                    {yoy ? (
                      <YoyChange yoy={yoy} />
                    ) : (
                      <p className="mt-1 text-[11px] font-medium text-slate-400">
                        {value == null ? 'Data belum tersedia' : ind.caption}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-3.5 flex items-center justify-between border-t border-iq-line/80 pt-2.5 text-[11px]">
                  <span className="text-slate-400">Nasional PK25</span>
                  <span className="font-bold text-iq-navy tabular-nums">
                    {ind.pk25}
                  </span>
                </div>
              </Card>
            )
          })}
        </div>
      </section>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.05fr_1.2fr]">
        <Card>
          <h2 className="text-[14.5px] font-bold text-iq-navy">
            Perbandingan berjenjang
          </h2>
          <p className="mt-0.5 text-[11.5px] text-slate-400">
            {isKab && kab
              ? `${displayKabName(kab)} → ${province.name} → Nasional`
              : `${province.name} → Nasional`}
          </p>

          <div className="mt-4 space-y-2.5">
            {comparisonLevels.map((lvl) => (
              <div
                key={lvl.name}
                className={`rounded-[9px] border px-4 py-3 ${
                  lvl.highlight
                    ? 'border-iq-blue/30 bg-[#eff6fd]'
                    : 'border-iq-line bg-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-bold tracking-[0.08em] text-slate-400 uppercase">
                      {lvl.tier}
                    </p>
                    <p className="mt-0.5 text-[13px] font-bold text-iq-navy">
                      {lvl.name}
                    </p>
                  </div>
                  {lvl.highlight ? (
                    <StatusChip status="simulasi-blue" label="Nasional" />
                  ) : (
                    <StatusChip
                      status={lvl.available ? 'model' : 'belum'}
                      label={lvl.available ? 'Estimasi 2026' : 'Data belum tersedia'}
                    />
                  )}
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2 border-t border-iq-line/60 pt-2.5 text-[11px]">
                  <div>
                    <p className="text-slate-400">mCPR</p>
                    <p className="mt-0.5 font-bold text-iq-navy tabular-nums">
                      {lvl.mcpr}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-400">Unmet Need</p>
                    <p className="mt-0.5 font-bold text-iq-navy tabular-nums">
                      {lvl.unmet}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-400">Demand Sat.</p>
                    <p className="mt-0.5 font-bold text-iq-navy tabular-nums">
                      {lvl.demand}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="flex flex-col">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-[14.5px] font-bold text-iq-navy">
                Tren indikator wilayah
              </h2>
              <p className="mt-0.5 text-[11.5px] text-slate-400">
                {isKab && kab ? displayKabName(kab) : province.name} • mCPR,
                Unmet Need, Demand Satisfied
              </p>
            </div>
            <StatusChip
              status={trendSeries.some((s) => s.points.length >= 2) ? 'model' : 'belum'}
              label={trendGrain === 'window' ? 'Jendela observasi' : 'Seri tahunan'}
            />
          </div>
          <div className="mt-4 flex-1">
            <TrendPlot
              series={trendSeries}
              emptyMessage="Data historis wilayah belum tersedia"
              xLabel={trendGrain === 'window' ? 'Jendela observasi' : 'Tahun'}
              heightClassName="h-[230px]"
            />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.45fr_1fr]">
        {isKab && kab ? (
          <Card>
            <h2 className="text-[14.5px] font-bold text-iq-navy">
              Konteks wilayah
            </h2>
            <p className="mt-0.5 text-[11.5px] text-slate-400">
              Ringkasan administratif {displayKabName(kab)}
            </p>
            <dl className="mt-4 grid grid-cols-1 gap-3 text-[12px] sm:grid-cols-2">
              <div className="rounded-[8px] border border-iq-line bg-iq-bg/60 p-3">
                <dt className="text-slate-400">Provinsi induk</dt>
                <dd className="mt-0.5 font-bold text-iq-navy">{province.name}</dd>
              </div>
              <div className="rounded-[8px] border border-iq-line bg-iq-bg/60 p-3">
                <dt className="text-slate-400">Kode kabupaten/kota</dt>
                <dd className="mt-0.5 font-bold text-iq-navy tabular-nums">
                  {kab.kode}
                </dd>
              </div>
              <div className="rounded-[8px] border border-iq-line bg-iq-bg/60 p-3">
                <dt className="text-slate-400">PK 2025 Demand Satisfied</dt>
                <dd className="mt-0.5 font-bold text-iq-navy tabular-nums">
                  {formatEstimasiPct(kab.pk2025['demand-satisfied'])}
                </dd>
              </div>
              <div className="rounded-[8px] border border-iq-line bg-iq-bg/60 p-3">
                <dt className="text-slate-400">Ketersediaan estimasi</dt>
                <dd className="mt-0.5 font-bold text-iq-navy">
                  {
                    estimasiIndicators.filter(
                      (ind) => kab.nilai2026[ind.slug] != null,
                    ).length
                  }{' '}
                  dari 12 indikator
                </dd>
              </div>
            </dl>
            <div className="mt-4">
              <Link
                to={profilProvinsiPath(province.slug)}
                className="text-[12px] font-semibold text-iq-blue hover:underline"
              >
                ← Kembali ke profil {province.name}
              </Link>
            </div>
          </Card>
        ) : (
          <Card>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-[14.5px] font-bold text-iq-navy">
                  Rincian kabupaten/kota
                </h2>
                <p className="mt-0.5 text-[11.5px] text-slate-400">
                  {kabList.length} kabupaten/kota di {province.name} • klik untuk
                  membuka profil kab/kota
                </p>
              </div>
              <Link
                to={eksplorasiProvinsiPath(province.slug)}
                className="text-[11.5px] font-semibold text-iq-blue hover:underline"
              >
                Buka peta {province.name} →
              </Link>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2 md:grid-cols-3">
              {kabList.map((item) => (
                <Link
                  key={item.kode}
                  to={profilKabupatenPath(province.slug, item.slug)}
                  className="flex items-center justify-between rounded-[7px] border border-iq-line/80 bg-white px-2.5 py-2 text-[11.5px] text-slate-700 transition hover:border-iq-blue/40 hover:bg-iq-bg"
                >
                  <span className="truncate">{displayKabName(item)}</span>
                  <span className="ml-2 shrink-0 text-[10.5px] tabular-nums text-slate-500">
                    {formatEstimasiPct(item.nilai2026['demand-satisfied'])}
                  </span>
                </Link>
              ))}
            </div>
          </Card>
        )}

        <Card>
          <h2 className="text-[14.5px] font-bold text-iq-navy">
            Sumber &amp; kelengkapan
          </h2>
          <p className="mt-0.5 text-[11.5px] text-slate-400">
            Status ketersediaan data untuk{' '}
            {isKab && kab ? displayKabName(kab) : province.name}
          </p>
          <ul className="mt-3.5 space-y-2.5 text-[12px]">
            <li className="flex items-center justify-between border-b border-iq-line/70 pb-2">
              <span className="text-slate-600">Estimasi 2026</span>
              <StatusChip
                status="model"
                label={`${
                  estimasiIndicators.filter((ind) =>
                    isKab
                      ? kab?.nilai2026[ind.slug] != null
                      : province.nilai2026[ind.slug] != null,
                  ).length
                } / 12 indikator`}
              />
            </li>
            <li className="flex items-center justify-between border-b border-iq-line/70 pb-2">
              <span className="text-slate-600">Tolok ukur PK25</span>
              <StatusChip status="referensi" label="Nasional tersedia" />
            </li>
            <li className="flex items-center justify-between">
              <span className="text-slate-600">Nilai kosong</span>
              <StatusChip status="belum" label="Data belum tersedia" />
            </li>
          </ul>
        </Card>
      </div>
    </PreviewShell>
  )
}
