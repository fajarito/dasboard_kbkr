import { useEffect, useMemo, useState } from 'react'
import { simulatedProvinces, wilayahIndicators } from './previewData'

export type PreviewModalKind =
  | null
  | 'indikator'
  | 'periode'
  | 'sumber'
  | 'wilayah'

type PreviewModalProps = {
  open: PreviewModalKind
  onClose: () => void
  selectedIndicator?: string
  onSelectIndicator?: (label: string) => void
  selectedPeriode?: string
  onSelectPeriode?: (value: string) => void
  selectedSumber?: string
  onSelectSumber?: (value: string) => void
  selectedWilayah?: string
  onSelectWilayah?: (value: string) => void
}

const sumberOptions = [
  { label: 'Semua sumber', disabled: false },
  { label: 'Referensi resmi PK25', disabled: false },
  { label: 'Referensi Portal PK25', disabled: false },
  { label: 'SIGA rutin — belum tersedia', disabled: true },
]

export function PreviewModal({
  open,
  onClose,
  selectedIndicator = 'Demand Satisfied',
  onSelectIndicator,
  selectedPeriode = 'PK25',
  onSelectPeriode,
  selectedSumber = 'Semua sumber',
  onSelectSumber,
  selectedWilayah = 'Nasional',
  onSelectWilayah,
}: PreviewModalProps) {
  const [query, setQuery] = useState('')

  const filteredProvinces = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return simulatedProvinces
    return simulatedProvinces.filter((p) => p.name.toLowerCase().includes(q))
  }, [query])

  useEffect(() => {
    if (!open) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-iq-navy/35 p-4 backdrop-blur-[1px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-[400px] overflow-hidden rounded-[12px] border border-iq-line bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {open === 'indikator' ? (
          <>
            <div className="flex items-start justify-between border-b border-iq-line px-4 py-3.5">
              <div>
                <h3 className="text-[14px] font-bold text-iq-navy">
                  Pilih indikator
                </h3>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  12 indikator prioritas • nilai referensi nasional PK25
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-md px-1.5 py-0.5 text-[14px] text-slate-400 hover:bg-iq-bg hover:text-iq-navy"
                aria-label="Tutup"
              >
                ×
              </button>
            </div>
            <ul className="max-h-[420px] divide-y divide-slate-100 overflow-y-auto p-2">
              {wilayahIndicators.map((item) => {
                const active =
                  selectedIndicator.toLowerCase() === item.label.toLowerCase()
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectIndicator?.(item.label)
                        onClose()
                      }}
                      className={`flex w-full items-center justify-between gap-3 rounded-[8px] px-3 py-2.5 text-left text-[12.5px] transition ${
                        active
                          ? 'bg-iq-blue-soft font-semibold text-iq-navy'
                          : 'text-slate-700 hover:bg-iq-bg'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 truncate">
                        <span className="text-[10.5px] font-bold text-slate-400">
                          {item.id}
                        </span>
                        <span className="truncate">{item.label}</span>
                      </span>
                      <span className="shrink-0 text-[12px] font-bold tabular-nums text-iq-navy">
                        {item.pk25}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </>
        ) : null}

        {open === 'periode' ? (
          <>
            <div className="flex items-start justify-between border-b border-iq-line px-4 py-3.5">
              <h3 className="text-[14px] font-bold text-iq-navy">
                Pilih periode
              </h3>
              <button
                type="button"
                onClick={onClose}
                className="rounded-md px-1.5 py-0.5 text-[14px] text-slate-400 hover:bg-iq-bg hover:text-iq-navy"
                aria-label="Tutup"
              >
                ×
              </button>
            </div>
            <div className="space-y-1.5 p-3">
              <button
                type="button"
                onClick={() => {
                  onSelectPeriode?.('PK25')
                  onClose()
                }}
                className={`w-full rounded-[8px] px-3 py-2.5 text-left ${
                  selectedPeriode === 'PK25'
                    ? 'bg-iq-blue-soft text-iq-navy'
                    : 'hover:bg-iq-bg'
                }`}
              >
                <p className="text-[13px] font-bold">PK25</p>
                <p className="text-[11px] text-slate-500">Referensi nasional</p>
              </button>
              <div className="cursor-not-allowed rounded-[8px] bg-slate-50 px-3 py-2.5 text-slate-400">
                <p className="text-[13px] font-semibold">Periode rutin SIGA</p>
                <p className="text-[11px]">— Belum tersedia</p>
              </div>
              <p className="pt-2 text-[11px] text-slate-400">
                Tidak ada periode pelaporan yang diasumsikan.
              </p>
            </div>
          </>
        ) : null}

        {open === 'sumber' ? (
          <>
            <div className="flex items-start justify-between border-b border-iq-line px-4 py-3.5">
              <h3 className="text-[14px] font-bold text-iq-navy">
                Pilih sumber data
              </h3>
              <button
                type="button"
                onClick={onClose}
                className="rounded-md px-1.5 py-0.5 text-[14px] text-slate-400 hover:bg-iq-bg hover:text-iq-navy"
                aria-label="Tutup"
              >
                ×
              </button>
            </div>
            <div className="space-y-1 p-3">
              {sumberOptions.map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  disabled={opt.disabled}
                  onClick={() => {
                    onSelectSumber?.(opt.label)
                    onClose()
                  }}
                  className={`flex w-full items-center justify-between rounded-[8px] px-3 py-2.5 text-left text-[12.5px] ${
                    opt.disabled
                      ? 'cursor-not-allowed text-slate-400'
                      : selectedSumber === opt.label
                        ? 'bg-iq-blue-soft font-semibold text-iq-navy'
                        : 'text-slate-700 hover:bg-iq-bg'
                  }`}
                >
                  <span>{opt.label}</span>
                  {!opt.disabled && selectedSumber === opt.label ? (
                    <span className="text-iq-blue">✓</span>
                  ) : null}
                </button>
              ))}
            </div>
          </>
        ) : null}

        {open === 'wilayah' ? (
          <>
            <div className="flex items-start justify-between border-b border-iq-line px-4 py-3.5">
              <div>
                <h3 className="text-[14px] font-bold text-iq-navy">
                  Pilih wilayah
                </h3>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  Nasional atau 38 provinsi
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-md px-1.5 py-0.5 text-[14px] text-slate-400 hover:bg-iq-bg hover:text-iq-navy"
                aria-label="Tutup"
              >
                ×
              </button>
            </div>
            <div className="p-3">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari provinsi..."
                className="mb-2 w-full rounded-[8px] border border-iq-line bg-iq-bg px-3 py-2 text-[12px] text-iq-navy outline-none focus:border-iq-blue"
              />
              <ul className="max-h-[300px] space-y-0.5 overflow-y-auto">
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectWilayah?.('Nasional')
                      onClose()
                    }}
                    className={`flex w-full items-center justify-between rounded-[8px] px-3 py-2 text-left text-[12.5px] ${
                      selectedWilayah === 'Nasional'
                        ? 'bg-iq-blue-soft font-semibold text-iq-navy'
                        : 'text-slate-700 hover:bg-iq-bg'
                    }`}
                  >
                    <span>Nasional (38 provinsi)</span>
                    {selectedWilayah === 'Nasional' ? (
                      <span className="text-iq-blue">✓</span>
                    ) : null}
                  </button>
                </li>
                {filteredProvinces.map((prov) => (
                  <li key={prov.code}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectWilayah?.(prov.name)
                        onClose()
                      }}
                      className={`flex w-full items-center justify-between rounded-[8px] px-3 py-2 text-left text-[12.5px] ${
                        selectedWilayah === prov.name
                          ? 'bg-iq-blue-soft font-semibold text-iq-navy'
                          : 'text-slate-700 hover:bg-iq-bg'
                      }`}
                    >
                      <span>{prov.name}</span>
                      <span className="text-[11px] tabular-nums text-slate-400">
                        {prov.demandSatisfied.toFixed(1).replace('.', ',')}%
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </>
        ) : null}
      </div>
    </div>
  )
}
