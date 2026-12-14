import {
  Map as MapLibreMap,
  setWorkerUrl,
  type MapLayerMouseEvent,
} from 'maplibre-gl'
import { useEffect, useMemo, useRef, useState } from 'react'
import 'maplibre-gl/dist/maplibre-gl.css'
import { PROVINCE_GEOJSON_URL } from '../lib/mapChoropleth'
import { formatPctComma } from './previewData'

if (typeof window !== 'undefined') {
  setWorkerUrl('/maplibre-gl-worker.mjs')
}

/** 5-step blue ramp matching Figma's illustrative choropleth map. */
export const FIGMA_BLUE_STEPS = [
  '#c4def6',
  '#93bfe9',
  '#5d9ad9',
  '#2d73be',
  '#174a85',
] as const

const SELECTED_TEAL = '#179b8b'
const NO_DATA_BLUE = '#d4e5f7'

type PreviewIndonesiaMapProps = {
  heightClassName?: string
  valuesByCode: Record<number, number>
  nameByCode?: Record<number, string>
  selectedCode?: number | null
  showZoomButtons?: boolean
  onSelectProvince?: (province: { code: number; name: string }) => void
}

function buildBlueExpression(
  valuesByCode: Record<number, number>,
  selectedCode: number | null | undefined,
): unknown[] {
  const vals = Object.values(valuesByCode).filter((v) => Number.isFinite(v))
  const min = vals.length ? Math.min(...vals) : 0
  const max = vals.length ? Math.max(...vals) : 100
  const span = Math.max(max - min, 0.01)

  const match: unknown[] = ['match', ['get', 'provinceCode']]
  for (const [rawCode, val] of Object.entries(valuesByCode)) {
    const code = Number(rawCode)
    if (!Number.isFinite(code) || !Number.isFinite(val)) continue
    if (selectedCode != null && code === selectedCode) {
      match.push(code, SELECTED_TEAL)
      continue
    }
    const ratio = (val - min) / span
    const idx = Math.min(
      FIGMA_BLUE_STEPS.length - 1,
      Math.max(0, Math.floor(ratio * FIGMA_BLUE_STEPS.length)),
    )
    match.push(code, FIGMA_BLUE_STEPS[idx])
  }
  if (selectedCode != null && valuesByCode[selectedCode] == null) {
    match.push(selectedCode, SELECTED_TEAL)
  }
  match.push(NO_DATA_BLUE)
  return match
}

export function PreviewIndonesiaMap({
  heightClassName = 'h-[260px] md:h-[300px]',
  valuesByCode,
  nameByCode = {},
  selectedCode = null,
  showZoomButtons = false,
  onSelectProvince,
}: PreviewIndonesiaMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<MapLibreMap | null>(null)
  const valuesRef = useRef(valuesByCode)
  const namesRef = useRef(nameByCode)
  const onSelectRef = useRef(onSelectProvince)
  const selectedRef = useRef(selectedCode)
  const joinedRef = useRef<{
    features: Array<{
      properties?: { provinceCode?: number }
      geometry?: { type: string; coordinates: unknown }
    }>
  } | null>(null)

  const [ready, setReady] = useState(false)
  const [hovered, setHovered] = useState<{
    code: number
    name: string
    value: number | null
  } | null>(null)

  valuesRef.current = valuesByCode
  namesRef.current = nameByCode
  onSelectRef.current = onSelectProvince
  selectedRef.current = selectedCode

  const fillExpression = useMemo(
    () => buildBlueExpression(valuesByCode, selectedCode),
    [valuesByCode, selectedCode],
  )

  useEffect(() => {
    let active = true
    let map: MapLibreMap | null = null

    const boot = async () => {
      try {
        const res = await fetch(PROVINCE_GEOJSON_URL)
        if (!res.ok) return
        const data = await res.json()
        if (!active || !containerRef.current) return

        const joined = {
          ...data,
          features: data.features.map(
            (feature: {
              properties?: Record<string, unknown>
              [key: string]: unknown
            }) => {
              const code = Number(feature.properties?.kode)
              return {
                ...feature,
                id: code,
                properties: {
                  ...feature.properties,
                  provinceCode: code,
                  provinceName: String(
                    feature.properties?.Propinsi ?? 'Provinsi',
                  ),
                },
              }
            },
          ),
        }

        joinedRef.current = joined

        map = new MapLibreMap({
          container: containerRef.current,
          style: {
            version: 8,
            sources: {},
            layers: [
              {
                id: 'iq-map-bg',
                type: 'background',
                paint: { 'background-color': '#f7fafd' },
              },
            ],
          },
          center: [118, -2.5],
          zoom: 3.6,
          minZoom: 2.2,
          maxZoom: 7.5,
          maxBounds: [
            [78, -24],
            [158, 18],
          ],
          renderWorldCopies: false,
          attributionControl: false,
        })
        mapRef.current = map

        const fitView = () => {
          if (!map) return
          map.resize()
          const selected = selectedRef.current
          const feature = joinedRef.current?.features.find(
            (item) => Number(item.properties?.provinceCode) === selected,
          )
          const bounds = feature ? geometryBounds(feature.geometry) : null
          map.fitBounds(bounds ?? [
            [94.8, -11.1],
            [141.1, 6.0],
          ], {
            padding: { top: 14, right: 18, bottom: 14, left: 18 },
            duration: 0,
            maxZoom: selected != null ? 6.4 : 5.2,
          })
        }

        map.on('load', () => {
          if (!active || !map) return
          map.addSource('iq-provinces', {
            type: 'geojson',
            data: joined,
            promoteId: 'provinceCode',
          })
          map.addLayer({
            id: 'iq-province-fill',
            type: 'fill',
            source: 'iq-provinces',
            paint: {
              'fill-color': NO_DATA_BLUE,
              'fill-opacity': [
                'case',
                ['boolean', ['feature-state', 'hover'], false],
                1,
                0.96,
              ],
            },
          })
          map.addLayer({
            id: 'iq-province-line',
            type: 'line',
            source: 'iq-provinces',
            paint: {
              'line-color': '#ffffff',
              'line-width': [
                'case',
                ['boolean', ['feature-state', 'hover'], false],
                1.8,
                0.75,
              ],
            },
          })
          fitView()
          requestAnimationFrame(() => {
            if (active) fitView()
          })
          setReady(true)
        })

        let lastHoverId: number | null = null

        const handleMove = (event: MapLayerMouseEvent) => {
          const feature = event.features?.[0]
          if (!feature || !map) return
          const code = Number(feature.properties?.provinceCode ?? 0)
          const fallback = String(feature.properties?.provinceName ?? 'Provinsi')
          const name = namesRef.current[code] ?? fallback
          const raw = valuesRef.current[code]
          setHovered({
            code,
            name,
            value: raw != null && Number.isFinite(raw) ? raw : null,
          })
          map.getCanvas().style.cursor = 'pointer'
          if (lastHoverId !== null && lastHoverId !== code) {
            map.setFeatureState(
              { source: 'iq-provinces', id: lastHoverId },
              { hover: false },
            )
          }
          map.setFeatureState(
            { source: 'iq-provinces', id: code },
            { hover: true },
          )
          lastHoverId = code
        }

        const handleLeave = () => {
          setHovered(null)
          if (!map) return
          map.getCanvas().style.cursor = ''
          if (lastHoverId !== null) {
            map.setFeatureState(
              { source: 'iq-provinces', id: lastHoverId },
              { hover: false },
            )
            lastHoverId = null
          }
        }

        const handleClick = (event: MapLayerMouseEvent) => {
          const feature = event.features?.[0]
          if (!feature) return
          const code = Number(feature.properties?.provinceCode ?? 0)
          const fallback = String(feature.properties?.provinceName ?? 'Provinsi')
          onSelectRef.current?.({
            code,
            name: namesRef.current[code] ?? fallback,
          })
        }

        map.on('mousemove', 'iq-province-fill', handleMove)
        map.on('mouseleave', 'iq-province-fill', handleLeave)
        map.on('click', 'iq-province-fill', handleClick)

        const ro = new ResizeObserver(() => {
          if (active && map && map.loaded()) {
            fitView()
          }
        })
        if (containerRef.current) ro.observe(containerRef.current)
        map.once('remove', () => ro.disconnect())
      } catch {
        // Silent fallback to container bg if WebGL unavailable
      }
    }

    void boot()

    return () => {
      active = false
      map?.remove()
      if (mapRef.current === map) mapRef.current = null
    }
  }, [])

  useEffect(() => {
    const map = mapRef.current
    if (!map || !ready || !map.getLayer('iq-province-fill')) return
    map.setPaintProperty('iq-province-fill', 'fill-color', fillExpression as never)
    const feature = joinedRef.current?.features.find(
      (item) => Number(item.properties?.provinceCode) === selectedCode,
    )
    const bounds = feature ? geometryBounds(feature.geometry) : null
    map.fitBounds(bounds ?? [
      [94.8, -11.1],
      [141.1, 6.0],
    ], {
      padding: { top: 14, right: 18, bottom: 14, left: 18 },
      duration: 350,
      maxZoom: selectedCode != null ? 6.4 : 5.2,
    })
  }, [fillExpression, ready, selectedCode])

  return (
    <div
      className={`relative overflow-hidden rounded-[8px] border border-iq-line/70 bg-[#f7fafd] ${heightClassName}`}
    >
      <div
        ref={containerRef}
        className="absolute inset-0 h-full w-full"
        role="application"
        aria-label="Peta sebaran indikator provinsi Indonesia"
      />

      {showZoomButtons ? (
        <div className="absolute top-3 right-3 z-10 flex flex-col overflow-hidden rounded-[8px] border border-iq-line bg-white shadow-xs">
          <button
            type="button"
            onClick={() => mapRef.current?.zoomIn({ duration: 200 })}
            className="flex h-7 w-7 items-center justify-center border-b border-iq-line text-[14px] font-bold text-iq-navy hover:bg-iq-bg"
            aria-label="Perbesar peta"
          >
            +
          </button>
          <button
            type="button"
            onClick={() => mapRef.current?.zoomOut({ duration: 200 })}
            className="flex h-7 w-7 items-center justify-center text-[14px] font-bold text-iq-navy hover:bg-iq-bg"
            aria-label="Perkecil peta"
          >
            −
          </button>
        </div>
      ) : null}

      {hovered && ready ? (
        <div className="pointer-events-none absolute top-3 left-3 z-10 rounded-[8px] border border-iq-line bg-white/95 px-3 py-2 shadow-sm">
          <p className="text-[11px] font-bold text-iq-navy">{hovered.name}</p>
          <p className="mt-0.5 text-[12px] font-extrabold tabular-nums text-iq-blue">
            {hovered.value != null ? formatPctComma(hovered.value) : '—'}
          </p>
        </div>
      ) : null}
    </div>
  )
}

function geometryBounds(
  geometry: { type: string; coordinates: unknown } | undefined,
): [[number, number], [number, number]] | null {
  if (!geometry) return null
  let minX = Infinity
  let minY = Infinity
  let maxX = -Infinity
  let maxY = -Infinity
  const walk = (node: unknown) => {
    if (!Array.isArray(node)) return
    if (typeof node[0] === 'number' && typeof node[1] === 'number') {
      minX = Math.min(minX, node[0])
      minY = Math.min(minY, node[1])
      maxX = Math.max(maxX, node[0])
      maxY = Math.max(maxY, node[1])
      return
    }
    for (const child of node) walk(child)
  }
  walk(geometry.coordinates)
  if (!Number.isFinite(minX)) return null
  return [
    [minX, minY],
    [maxX, maxY],
  ]
}

export function BlueLegendBar() {
  return (
    <div className="flex items-center gap-2 text-[11px] text-slate-500">
      <span>Rendah</span>
      <div className="flex items-center gap-0.5">
        {FIGMA_BLUE_STEPS.map((hex) => (
          <span
            key={hex}
            className="h-2.5 w-4 first:rounded-l-[3px] last:rounded-r-[3px]"
            style={{ backgroundColor: hex }}
          />
        ))}
      </div>
      <span>Tinggi</span>
    </div>
  )
}
