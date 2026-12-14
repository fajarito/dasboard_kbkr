import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { DemandSatisfiedDetailPage } from './pages/DemandSatisfiedDetailPage'
import { FourTDetailPage } from './pages/FourTDetailPage'
import { GenericIndicatorDetailPage } from './pages/GenericIndicatorDetailPage'
import { KbppTanpaMalDetailPage } from './pages/KbppTanpaMalDetailPage'
import { KtdDetailPage } from './pages/KtdDetailPage'
import { McprDetailPage } from './pages/McprDetailPage'
import { MiiDetailPage } from './pages/MiiDetailPage'
import { MkjpDetailPage } from './pages/MkjpDetailPage'
import { OverviewPage } from './pages/OverviewPage'
import { PetaCapaianPage } from './pages/PetaCapaianPage'
import { UnmetNeedDetailPage } from './pages/UnmetNeedDetailPage'
import { WilayahKhususDetailPage } from './pages/WilayahKhususDetailPage'
import { remainingIndicators } from './data/remainingIndicators'
import { AnalisisIndikatorPage } from './preview/AnalisisIndikatorPage'
import { DashboardNasionalPage } from './preview/DashboardNasionalPage'
import { EksplorasiGeografisPage } from './preview/EksplorasiGeografisPage'
import { KualitasDataPage } from './preview/KualitasDataPage'
import { ProfilWilayahPage } from './preview/ProfilWilayahPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardNasionalPage />} />
        <Route path="/eksplorasi" element={<EksplorasiGeografisPage />} />
        <Route
          path="/eksplorasi/:provinsiSlug"
          element={<EksplorasiGeografisPage />}
        />
        <Route path="/analisis" element={<AnalisisIndikatorPage />} />
        <Route
          path="/profil"
          element={<Navigate to="/profil/jawa-barat" replace />}
        />
        <Route path="/profil/:provinsiSlug" element={<ProfilWilayahPage />} />
        <Route
          path="/profil/:provinsiSlug/:kabupatenSlug"
          element={<ProfilWilayahPage />}
        />
        <Route path="/kualitas" element={<KualitasDataPage />} />

        <Route path="/klasik" element={<OverviewPage />} />
        <Route path="/peta" element={<PetaCapaianPage />} />
        <Route path="/indikator/mcpr" element={<McprDetailPage />} />
        <Route path="/indikator/unmet-need" element={<UnmetNeedDetailPage />} />
        <Route
          path="/indikator/demand-satisfied"
          element={<DemandSatisfiedDetailPage />}
        />
        <Route path="/indikator/4t" element={<FourTDetailPage />} />
        <Route path="/indikator/ktd" element={<KtdDetailPage />} />
        <Route path="/indikator/mii" element={<MiiDetailPage />} />
        <Route path="/indikator/mkjp" element={<MkjpDetailPage />} />
        <Route
          path="/indikator/wilayah-khusus"
          element={<WilayahKhususDetailPage />}
        />
        <Route
          path="/indikator/kbpp-tanpa-mal"
          element={<KbppTanpaMalDetailPage />}
        />
        {remainingIndicators.map((config) => (
          <Route
            key={config.slug}
            path={`/indikator/${config.slug}`}
            element={<GenericIndicatorDetailPage config={config} />}
          />
        ))}
        <Route
          path="/indikator"
          element={<Navigate to="/indikator/mcpr" replace />}
        />

        <Route path="/preview" element={<Navigate to="/" replace />} />
        <Route
          path="/preview/eksplorasi"
          element={<Navigate to="/eksplorasi" replace />}
        />
        <Route
          path="/preview/eksplorasi/jawa-barat"
          element={<Navigate to="/eksplorasi/jawa-barat" replace />}
        />
        <Route
          path="/preview/analisis"
          element={<Navigate to="/analisis" replace />}
        />
        <Route
          path="/preview/profil"
          element={<Navigate to="/profil/jawa-barat" replace />}
        />
        <Route
          path="/preview/profil/bogor"
          element={<Navigate to="/profil/jawa-barat/bogor" replace />}
        />
        <Route
          path="/preview/kualitas"
          element={<Navigate to="/kualitas" replace />}
        />
        <Route
          path="/preview/indikator"
          element={<Navigate to="/analisis" replace />}
        />
        <Route
          path="/preview/service"
          element={<Navigate to="/kualitas" replace />}
        />
        <Route
          path="/preview/peta"
          element={<Navigate to="/eksplorasi" replace />}
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
