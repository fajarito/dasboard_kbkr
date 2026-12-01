import { Link } from 'react-router-dom'
import { MapSection } from '../components/MapSection'
import { PreviewLayout } from './PreviewLayout'

export function PreviewPetaPage() {
  return (
    <PreviewLayout mobileTitle="Peta Capaian">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-[22px] font-extrabold tracking-tight text-navy-950 sm:text-[26px]">
            Peta Capaian
          </h1>
          <p className="mt-1 max-w-3xl text-[13px] text-slate-500 sm:text-[14px]">
            Cuplikan peta pada jalur preview. Untuk selector indikator penuh,
            buka halaman Peta produksi.
          </p>
        </div>
        <Link
          to="/peta"
          className="inline-flex self-start rounded-xl bg-brand-500 px-3.5 py-2 text-[12px] font-semibold text-white shadow-sm shadow-brand-500/25 transition hover:bg-brand-600"
        >
          Buka Peta produksi
        </Link>
      </div>

      <MapSection />
    </PreviewLayout>
  )
}
