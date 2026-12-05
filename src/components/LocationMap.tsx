import { GraduationCap, MapPin, Plane, ShoppingBag } from 'lucide-react'
import type { Translations } from '../i18n/translations'
import { LOCATION_MAP as M } from '../data/locationMapData'

/*
  Real map, north up: roads, rivers, lakes and the airport runways are OpenStreetMap geometry
  (src/data/locationMapData.ts), the village pin is its 2GIS position. Only the styling is ours.
*/

const P = M.points
// numbered points, same order as t.location.map.points (the 6th is the nearest school)
const NUMBERED: ReadonlyArray<readonly [number, number]> = [P.aport, P.airport, P.voad, P.toleBi, P.alFarabi, P.schools[0].xy]
// 1 km at this projection (lon 0.012343° at 43.3° N)
const KM = 0.012343 * (M.w / (77.118 - 76.902))

const LEGEND_ICONS = [ShoppingBag, Plane, null, null, null, GraduationCap] as const

/** a label with a halo, readable over any road */
function Label({ x, y, text, rotate = 0, size = 15, weight = 700, color = '#6B5226' }: { x: number; y: number; text: string; rotate?: number; size?: number; weight?: number; color?: string }) {
  return (
    <text
      x={x}
      y={y}
      transform={rotate ? `rotate(${rotate} ${x} ${y})` : undefined}
      textAnchor="middle"
      fontSize={size}
      fontWeight={weight}
      fill={color}
      stroke="#F3F1EA"
      strokeWidth={5}
      strokeLinejoin="round"
      paintOrder="stroke"
    >
      {text}
    </text>
  )
}

export function LocationMap({ t }: { t: Translations }) {
  const m = t.location.map
  const [vx, vy] = P.village
  return (
    <figure className="rounded-3xl overflow-hidden border border-[#171A18]/10 bg-white shadow-sm" data-reveal>
      <div className="relative bg-[#F3F1EA]">
        <svg viewBox={`0 0 ${M.w} ${M.h}`} className="block w-full h-auto" role="img" aria-label={m.title}>
          <defs>
            <filter id="pin-shadow" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#141816" floodOpacity="0.35" />
            </filter>
          </defs>

          {/* water */}
          <path d={M.water} fill="#BFDCE8" stroke="#A9CFE0" strokeWidth="1" />
          <path d={M.rivers} fill="none" stroke="#A9D0E3" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

          {/* airport runways */}
          <path d={M.runways} fill="none" stroke="#CFCCC2" strokeWidth="9" strokeLinecap="butt" />
          <path d={M.runways} fill="none" stroke="#FFFFFF" strokeWidth="1.2" strokeDasharray="10 9" />

          {/* the street network of the city and suburbs */}
          <path d={M.roads.minor} fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d={M.roads.major} fill="none" stroke="#DCD5C3" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d={M.roads.major} fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d={M.roads.bakad} fill="none" stroke="#D8CDB4" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />

          {/* the roads that matter for the commute */}
          {[M.roads.toleBi, M.roads.alFarabi].map((d, i) => (
            <g key={`s${i}`}>
              <path d={d} fill="none" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
              <path d={d} fill="none" stroke="#EFCB86" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          ))}
          {[M.roads.kuldzha, M.roads.voad].map((d, i) => (
            <g key={`k${i}`}>
              <path d={d} fill="none" stroke="#FFFFFF" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
              <path d={d} fill="none" stroke="#E2A93F" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          ))}

          {/* the way from the village into town */}
          <path d={M.route} fill="none" stroke="#1B332A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 9" className="map-route" />

          {/* names (on phones the numbered list below does this job) */}
          <g className="hidden sm:inline">
            <Label x={392} y={360} rotate={-47} text={m.roads.kuldzha} />
            <Label x={330} y={540} rotate={-83} text={m.roads.voad} />
            <Label x={190} y={598} rotate={-4} text={m.roads.toleBi} color="#8A7246" size={14} />
            <Label x={130} y={712} rotate={-12} text={m.roads.alFarabi} color="#8A7246" size={14} />
          </g>
          <Label x={120} y={470} text={m.city.toUpperCase()} size={34} weight={800} color="#B9AE95" />

          {/* other schools and the kindergarten near the village */}
          {P.schools.slice(1).filter((s) => Math.hypot(s.xy[0] - vx, s.xy[1] - vy) > 70).map((s, i) => (
            <g key={i} transform={`translate(${s.xy[0]} ${s.xy[1]})`}>
              <circle r="9" fill="#FFFFFF" stroke="#1B332A" strokeWidth="2.5" />
              <circle r="3.5" fill="#1B332A" />
            </g>
          ))}

          {/* numbered points */}
          {NUMBERED.map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`} filter="url(#pin-shadow)">
              <circle r="21" fill="#1B332A" stroke="#F2D9A2" strokeWidth="3.5" />
              <text y="7.5" textAnchor="middle" fontSize="22" fontWeight="800" fill="#F2D9A2">{i + 1}</text>
            </g>
          ))}

          {/* the village */}
          <g transform={`translate(${vx} ${vy})`}>
            <circle r="40" fill="#C9A96E" opacity="0.28" className="map-pulse" />
            <g filter="url(#pin-shadow)">
              <path d="M 0 0 C -15 -18 -22 -27 -22 -40 A 22 22 0 1 1 22 -40 C 22 -27 15 -18 0 0 Z" fill="#C9A96E" stroke="#FFFFFF" strokeWidth="3.5" />
              <circle cy="-40" r="8" fill="#FFFFFF" />
            </g>
            <g transform="translate(0 -86)">
              <rect x="-90" y="-21" width="180" height="38" rx="19" fill="#1B332A" />
              <text y="6" textAnchor="middle" fontSize="20" fontWeight="800" fill="#F6F4EF">{m.village}</text>
            </g>
          </g>

          {/* north arrow + scale */}
          <g transform={`translate(${M.w - 40} 40)`}>
            <circle r="22" fill="#FFFFFF" opacity="0.9" />
            <path d="M 0 -14 L 7 7 L 0 2 L -7 7 Z" fill="#1B332A" />
            <text y="18" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1B332A">N</text>
          </g>
          <g transform={`translate(24 ${M.h - 30})`}>
            <rect x="-8" y="-20" width={KM * 2 + 46} height="32" rx="8" fill="#FFFFFF" opacity="0.85" />
            <path d={`M 0 0 h ${KM * 2} M 0 -6 v 6 M ${KM} -4 v 4 M ${KM * 2} -6 v 6`} stroke="#1B332A" strokeWidth="2.5" fill="none" />
            <text x={KM * 2 + 8} y="4" fontSize="14" fontWeight="700" fill="#1B332A">2 км</text>
          </g>
        </svg>
        <figcaption className="absolute left-3 top-2 text-[10px] sm:text-[11px] text-[#6B6F68]">{m.note}</figcaption>
        <a
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noopener noreferrer"
          className="absolute right-2 bottom-1.5 text-[9px] sm:text-[10px] text-[#6B6F68] hover:underline"
        >
          © OpenStreetMap
        </a>
      </div>

      {/* travel times */}
      <div className="p-4 sm:p-5">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#8A6D3B] mb-3">
          <MapPin className="w-3.5 h-3.5" />
          {m.title}
        </div>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-x-5 gap-y-2.5">
          {m.points.map((p, i) => {
            const Icon = LEGEND_ICONS[i]
            return (
              <li key={p.label} className="flex items-center gap-3">
                <span className="grid place-items-center w-7 h-7 rounded-full bg-[#1B332A] text-[#F2D9A2] text-xs font-extrabold shrink-0">
                  {i + 1}
                </span>
                <span className="min-w-[88px] whitespace-nowrap font-display text-lg font-bold text-[#1B332A] leading-none">{p.time}</span>
                <span className="text-sm text-[#3B403C] leading-snug flex items-center gap-1.5">
                  {Icon && <Icon className="w-3.5 h-3.5 text-[#8A6D3B] shrink-0" />}
                  {p.label}
                </span>
              </li>
            )
          })}
        </ol>
      </div>
    </figure>
  )
}
