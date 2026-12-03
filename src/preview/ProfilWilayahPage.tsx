import { Link } from 'react-router-dom'
import { kabListJabar, wilayahIndicators } from './previewData'
import { PreviewShell } from './PreviewShell'
import { Card, EmptyTrendPlot, StatusChip } from './ui'

type ProfilProps = {
  region?: 'jawa-barat' | 'bogor'
}

export function ProfilWilayahPage({ region = 'jawa-barat' }: ProfilProps) {
  const isBogor = region === 'bogor'

  const heroStats = isBogor
    ? [
        { label: 'Penduduk', value: '—', note: 'Belum tersedia' },
        { label: 'Pasangan usia subur', value: '—', note: 'Belum tersedia' },
        { label: 'Peserta KB aktif', value: '—', note: 'Belum tersedia' },
        { label: 'Kecamatan', value: '40', note: 'Wilayah administratif' },
      ]
    : [
        { label: 'Penduduk', value: '—', note: 'Belum tersedia' },
        { label: 'Pasangan usia subur', value: '—', note: 'Belum tersedia' },
        { label: 'Peserta KB aktif', value: '—', note: 'Belum tersedia' },
        { label: 'Kabupaten/kota', value: '27', note: '18 kab • 9 kota' },
      ]

  const comparisonLevels = isBogor
    ? [
        {
          tier: 'Kabupaten/kota ini',
          name: 'Kabupaten Bogor',
          mcpr: '—',
          unmet: '—',
          demand: '—',
          highlight: false,
        },
        {
          tier: 'Provinsi induk',
          name: 'Jawa Barat',
          mcpr: '—',
          unmet: '—',
          demand: '—',
          highlight: false,
        },
        {
          tier: 'Referensi nasional',
          name: 'Nasional (PK25)',
          mcpr: '60,08%',
          unmet: '13,15%',
          demand: '80,42%',
          highlight: true,
        },
      ]
    : [
        {
          tier: 'Provinsi ini',
          name: 'Jawa Barat',
          mcpr: '—',
          unmet: '—',
          demand: '—',
          highlight: false,
        },
        {
          tier: 'Referensi nasional',
          name: 'Nasional (PK25)',
          mcpr: '60,08%',
          unmet: '13,15%',
          demand: '80,42%',
          highlight: true,
        },
      ]

  return (
    <PreviewShell>
      {/* Breadcrumb + Quick Switcher between Jawa Barat and Kabupaten Bogor */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-[11.5px] text-slate-500">
          <Link to="/preview" className="hover:text-iq-blue hover:underline">
            Indonesia
          </Link>
          <span className="text-slate-300">›</span>
          {isBogor ? (
            <>
              <Link
                to="/preview/profil"
                className="hover:text-iq-blue hover:underline"
              >
                Jawa Barat
              </Link>
              <span className="text-slate-300">›</span>
              <span className="font-semibold text-iq-navy">
                Kabupaten Bogor
              </span>
            </>
          ) : (
            <span className="font-semibold text-iq-navy">Jawa Barat</span>
          )}
        </div>

        <div className="inline-flex rounded-[9px] border border-iq-line bg-white p-1 text-[11.5px] font-semibold">
          <Link
            to="/preview/profil"
            className={`rounded-[7px] px-3 py-1 transition ${
              !isBogor
                ? 'bg-iq-navy text-white'
                : 'text-slate-600 hover:text-iq-navy'
            }`}
          >
            Provinsi: Jawa Barat
          </Link>
          <Link
            to="/preview/profil/bogor"
            className={`rounded-[7px] px-3 py-1 transition ${
              isBogor
                ? 'bg-iq-navy text-white'
                : 'text-slate-600 hover:text-iq-navy'
            }`}
          >
            Kabupaten: Bogor
          </Link>
        </div>
      </div>

      {/* Unified Navy Hero Banner matching figma-profil-wilayah-jawa-barat-1-top */}
      <section className="overflow-hidden rounded-[12px] bg-iq-navy text-white shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4 px-6 pt-5 pb-4">
          <div>
            <p className="text-[10px] font-bold tracking-[0.14em] text-[#7ab8ee] uppercase">
              {isBogor ? 'Profil kabupaten/kota' : 'Profil provinsi'}
            </p>
            <h1 className="mt-1 text-[26px] leading-tight font-extrabold tracking-tight text-white">
              {isBogor ? 'Kabupaten Bogor' : 'Jawa Barat'}
            </h1>
            <p className="mt-1 text-[12px] text-slate-300/90">
              {isBogor
                ? 'Provinsi Jawa Barat • Kode wilayah 3201 • Referensi PK25'
                : 'Pulau Jawa • Kode wilayah 32 • 27 kabupaten/kota • Referensi PK25'}
            </p>
          </div>
          <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-slate-200">
            Data wilayah belum tersedia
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
              <p className="mt-0.5 text-[10.5px] text-slate-400">{stat.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 12 Indikator Wilayah — 4x3 grid matching Figma cards cleanly */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-[15.5px] font-bold text-iq-navy">
              12 indikator wilayah
            </h2>
            <p className="mt-0.5 text-[11.5px] text-slate-400">
              Nilai wilayah dibandingkan terhadap tolok ukur Nasional PK25
            </p>
          </div>
          <StatusChip status="belum" label="Menunggu data wilayah" />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {wilayahIndicators.map((ind) => (
            <Card key={ind.id} className="flex flex-col justify-between p-4!">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold tracking-[0.08em] text-slate-400">
                    {ind.id}
                  </span>
                  <span className="text-[10px] font-medium text-slate-400">
                    {isBogor ? 'Kab. Bogor' : 'Jawa Barat'}
                  </span>
                </div>
                <p className="mt-1.5 min-h-[34px] text-[12.5px] leading-snug font-semibold text-iq-navy">
                  {ind.label}
                </p>

                <div className="mt-3">
                  <p className="text-[24px] leading-none font-extrabold text-slate-300">
                    —
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-slate-400">
                    Belum tersedia
                  </p>
                </div>
              </div>

              <div className="mt-3.5 flex items-center justify-between border-t border-iq-line/80 pt-2.5 text-[11px]">
                <span className="text-slate-400">Nasional PK25</span>
                <span className="font-bold text-iq-navy tabular-nums">
                  {ind.pk25}
                </span>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Perbandingan Berjenjang + Tren Historis */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.05fr_1.2fr]">
        <Card>
          <h2 className="text-[14.5px] font-bold text-iq-navy">
            Perbandingan berjenjang
          </h2>
          <p className="mt-0.5 text-[11.5px] text-slate-400">
            {isBogor
              ? 'Kabupaten Bogor → Jawa Barat → Nasional'
              : 'Jawa Barat → Nasional'}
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
                    <StatusChip status="simulasi-blue" label="Referensi" />
                  ) : (
                    <StatusChip status="belum" label="Belum tersedia" />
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
                {isBogor ? 'Kabupaten Bogor' : 'Jawa Barat'} • mCPR, Unmet Need,
                Demand Satisfied
              </p>
            </div>
            <StatusChip status="belum" label="Belum tersedia" />
          </div>
          <div className="mt-4 flex-1">
            <EmptyTrendPlot
              message="Data historis wilayah belum tersedia"
              xLabel="Periode observasi sebanding"
              heightClassName="h-[230px]"
            />
          </div>
        </Card>
      </div>

      {/* Bottom Row: Rincian Kabupaten/Kota (for Jabar) or Konteks Wilayah (for Bogor) + Sumber */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.45fr_1fr]">
        {isBogor ? (
          <Card>
            <h2 className="text-[14.5px] font-bold text-iq-navy">
              Konteks wilayah
            </h2>
            <p className="mt-0.5 text-[11.5px] text-slate-400">
              Ringkasan administratif Kabupaten Bogor
            </p>
            <dl className="mt-4 grid grid-cols-1 gap-3 text-[12px] sm:grid-cols-2">
              <div className="rounded-[8px] border border-iq-line bg-iq-bg/60 p-3">
                <dt className="text-slate-400">Provinsi induk</dt>
                <dd className="mt-0.5 font-bold text-iq-navy">Jawa Barat</dd>
              </div>
              <div className="rounded-[8px] border border-iq-line bg-iq-bg/60 p-3">
                <dt className="text-slate-400">Jumlah kecamatan</dt>
                <dd className="mt-0.5 font-bold text-iq-navy">40 kecamatan</dd>
              </div>
              <div className="rounded-[8px] border border-iq-line bg-iq-bg/60 p-3">
                <dt className="text-slate-400">Kode Kemendagri / BPS</dt>
                <dd className="mt-0.5 font-bold text-iq-navy tabular-nums">
                  32.01
                </dd>
              </div>
              <div className="rounded-[8px] border border-iq-line bg-iq-bg/60 p-3">
                <dt className="text-slate-400">Ketersediaan estimasi</dt>
                <dd className="mt-0.5 font-bold text-slate-500">
                  Menunggu model SAE kab/kota
                </dd>
              </div>
            </dl>
            <div className="mt-4">
              <Link
                to="/preview/profil"
                className="text-[12px] font-semibold text-iq-blue hover:underline"
              >
                ← Kembali ke profil Provinsi Jawa Barat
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
                  27 kabupaten/kota di Jawa Barat • klik Kabupaten Bogor untuk
                  membuka profil kab/kota
                </p>
              </div>
              <Link
                to="/preview/eksplorasi/jawa-barat"
                className="text-[11.5px] font-semibold text-iq-blue hover:underline"
              >
                Buka peta Jawa Barat →
              </Link>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2 md:grid-cols-3">
              {kabListJabar.map((kab) => {
                const isBogorItem = kab === 'Kabupaten Bogor'
                return (
                  <Link
                    key={kab}
                    to="/preview/profil/bogor"
                    className={`flex items-center justify-between rounded-[7px] border px-2.5 py-2 text-[11.5px] transition ${
                      isBogorItem
                        ? 'border-iq-blue/40 bg-iq-blue-soft font-bold text-iq-navy'
                        : 'border-iq-line/80 bg-white text-slate-700 hover:border-iq-blue/40 hover:bg-iq-bg'
                    }`}
                  >
                    <span className="truncate">{kab}</span>
                    <span className="ml-2 shrink-0 text-[10.5px] text-slate-400">
                      →
                    </span>
                  </Link>
                )
              })}
            </div>
          </Card>
        )}

        <Card>
          <h2 className="text-[14.5px] font-bold text-iq-navy">
            Sumber &amp; kelengkapan
          </h2>
          <p className="mt-0.5 text-[11.5px] text-slate-400">
            Status ketersediaan data untuk{' '}
            {isBogor ? 'Kabupaten Bogor' : 'Jawa Barat'}
          </p>
          <ul className="mt-3.5 space-y-2.5 text-[12px]">
            <li className="flex items-center justify-between border-b border-iq-line/70 pb-2">
              <span className="text-slate-600">Pelaporan rutin SIGA</span>
              <StatusChip status="belum" label="Belum tersedia" />
            </li>
            <li className="flex items-center justify-between border-b border-iq-line/70 pb-2">
              <span className="text-slate-600">Estimasi model SAE</span>
              <StatusChip status="belum" label="Belum tersedia" />
            </li>
            <li className="flex items-center justify-between">
              <span className="text-slate-600">Tolok ukur Nasional PK25</span>
              <StatusChip status="simulasi-blue" label="Tersedia (nasional)" />
            </li>
          </ul>
        </Card>
      </div>
    </PreviewShell>
  )
}
