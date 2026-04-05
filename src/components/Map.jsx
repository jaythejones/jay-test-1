import { useEffect, useRef } from "react"

// LA bounding box
const LA_CENTER = { lat: 34.052235, lng: -118.243683 }
const MAP_W = 800
const MAP_H = 600

// Project lat/lng to pixel coords within our SVG viewport
function project(lat, lng) {
  const latMin = 33.95, latMax = 34.20
  const lngMin = -118.55, lngMax = -118.10
  const x = ((lng - lngMin) / (lngMax - lngMin)) * MAP_W
  const y = ((latMax - lat) / (latMax - latMin)) * MAP_H
  return { x, y }
}

export default function Map({ restaurants, selected }) {
  const svgRef = useRef(null)

  // Pan selected pin into view
  useEffect(() => {
    if (selected && svgRef.current) {
      const el = svgRef.current.querySelector(`[data-id="${selected.id}"]`)
      el?.scrollIntoView({ behavior: "smooth", block: "nearest" })
    }
  }, [selected])

  return (
    <div className="relative w-full h-full overflow-hidden bg-sky-50">
      {/* Tiled background hint */}
      <div className="absolute inset-0 opacity-10"
        style={{ backgroundImage: "radial-gradient(circle, #94a3b8 1px, transparent 1px)", backgroundSize: "24px 24px" }}
      />

      <svg
        ref={svgRef}
        viewBox={`0 0 ${MAP_W} ${MAP_H}`}
        className="w-full h-full"
        style={{ maxHeight: "100%" }}
      >
        {/* Simple stylized road lines for LA grid feel */}
        {[100, 200, 300, 400, 500, 600, 700].map(x => (
          <line key={`v${x}`} x1={x} y1={0} x2={x} y2={MAP_H} stroke="#cbd5e1" strokeWidth="1" />
        ))}
        {[100, 200, 300, 400, 500].map(y => (
          <line key={`h${y}`} x1={0} y1={y} x2={MAP_W} y2={y} stroke="#cbd5e1" strokeWidth="1" />
        ))}

        {/* City label */}
        <text x={MAP_W / 2} y={MAP_H / 2} textAnchor="middle" fill="#e2e8f0" fontSize="48" fontWeight="bold" opacity="0.4">
          Los Angeles
        </text>

        {/* Pins */}
        {restaurants.map((r) => {
          const { x, y } = project(r.lat, r.lng)
          const isSelected = selected?.id === r.id
          return (
            <g key={r.id} data-id={r.id} transform={`translate(${x}, ${y})`} className="cursor-pointer">
              {isSelected && (
                <circle cx={0} cy={0} r={22} fill="rgba(244,63,94,0.2)" />
              )}
              {/* Pin drop shape */}
              <path
                d="M0,-18 C-8,-18 -14,-12 -14,-5 C-14,4 0,18 0,18 C0,18 14,4 14,-5 C14,-12 8,-18 0,-18 Z"
                fill={isSelected ? "#f43f5e" : "#64748b"}
                stroke="white"
                strokeWidth="1.5"
              />
              <circle cx={0} cy={-5} r={4} fill="white" />
              {/* Number badge */}
              <text x={0} y={-3} textAnchor="middle" fill={isSelected ? "#f43f5e" : "#64748b"} fontSize="9" dy="1">
              </text>
              {/* Tooltip on selected */}
              {isSelected && (
                <foreignObject x={12} y={-40} width="160" height="48">
                  <div className="bg-white border border-rose-200 rounded-lg shadow-lg px-2 py-1.5 text-left">
                    <p className="text-xs font-bold text-rose-700 leading-tight truncate">{r.name}</p>
                    <p className="text-xs text-stone-500 truncate">{r.cuisine}</p>
                  </div>
                </foreignObject>
              )}
            </g>
          )
        })}
      </svg>
    </div>
  )
}
