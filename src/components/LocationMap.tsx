import { GraduationCap, MapPin, Plane, ShoppingBag } from 'lucide-react'
import type { Translations } from '../i18n/translations'

/*
  Drawn scheme (north up) of the real road layout east of Almaty, traced from OpenStreetMap:
  the village sits just north of the Kuldzha highway; west of it the highway crosses the
  Eastern bypass (ВОАД), which runs south past Tole bi to Al-Farabi; the airport is to the north-west.
*/

// numbered points, same order as t.location.map.points
const POINTS: Array<[number, number]> = [
  [452, 266], // 1 Aport Mall East
  [292, 112], // 2 airport
  [378, 282], // 3 ВОАД junction
  [346, 392], // 4 Tole bi
  [333, 470], // 5 Al-Farabi
  [690, 252], // 6 schools & kindergartens
]
const VILLAGE: [number, number] = [575, 236]

const KULDZHA = 'M -10 302 C 140 300 260 292 378 282 S 610 250 810 214'
const VOAD = 'M 585 -10 C 500 100 420 200 378 282 S 330 420 333 510'
const TOLE_BI = 'M -10 400 L 346 392'
const AL_FARABI = 'M -10 472 C 120 470 240 471 333 470'
const ROUTE = 'M 575 252 C 520 258 440 270 378 282 S 332 420 333 470'

const LEGEND_ICONS = [ShoppingBag, Plane, null, null, null, GraduationCap] as const

export function LocationMap({ t }: { t: Translations }) {
  const m = t.location.map
  return (
    <figure className="rounded-3xl overflow-hidden border border-[#171A18]/10 bg-white shadow-sm" data-reveal>
      <div className="relative bg-[#EEF0E8]">
        <svg viewBox="0 0 800 500" className="block w-full h-auto" role="img" aria-label={m.title}>
          <defs>
            <pattern id="city-grid" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(-4)">
              <path d="M 22 0 L 0 0 0 22" fill="none" stroke="#D9D2C2" strokeWidth="1" />
            </pattern>
            <linearGradient id="mountains" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#B9CDB2" />
              <stop offset="1" stopColor="#8FB08A" />
            </linearGradient>
            <filter id="pin-shadow" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#141816" floodOpacity="0.35" />
            </filter>
          </defs>

          {/* city of Almaty */}
          <path d="M -10 228 C 90 236 230 250 330 262 C 345 330 330 420 320 510 L -10 510 Z" fill="#F4EFE4" />
          <path d="M -10 228 C 90 236 230 250 330 262 C 345 330 330 420 320 510 L -10 510 Z" fill="url(#city-grid)" />
          <text x="120" y="350" className="fill-[#B5AA92]" fontSize="34" fontWeight="700" letterSpacing="6">{m.city.toUpperCase()}</text>

          {/* foothills of the Zailiysky Alatau */}
          <path d="M 420 510 L 470 400 L 520 430 L 575 352 L 625 398 L 680 330 L 730 372 L 810 318 L 810 510 Z" fill="url(#mountains)" opacity="0.85" />
          <path d="M 520 510 L 575 420 L 620 452 L 690 392 L 750 430 L 810 400 L 810 510 Z" fill="#7FA27A" opacity="0.6" />
          <text x="790" y="490" textAnchor="end" className="hidden sm:inline fill-[#F4F7F1]" fontSize="17" fontWeight="600" letterSpacing="2">{m.mountains}</text>

          {/* airport */}
          <g transform="translate(292 112) rotate(-28)">
            <rect x="-70" y="-7" width="140" height="14" rx="3" fill="#C9C7BF" />
            <line x1="-62" y1="0" x2="62" y2="0" stroke="#fff" strokeWidth="2" strokeDasharray="10 8" />
          </g>

          {/* roads */}
          {[KULDZHA, VOAD, TOLE_BI, AL_FARABI].map((d, i) => (
            <path key={`c${i}`} d={d} fill="none" stroke="#FFFFFF" strokeWidth={i < 2 ? 15 : 10} strokeLinecap="round" />
          ))}
          <path id="road-kuldzha" d={KULDZHA} fill="none" stroke="#E7B65C" strokeWidth="8" strokeLinecap="round" />
          <path id="road-voad" d={VOAD} fill="none" stroke="#E7B65C" strokeWidth="8" strokeLinecap="round" />
          <path d={TOLE_BI} fill="none" stroke="#D6CDB9" strokeWidth="5" strokeLinecap="round" />
          <path d={AL_FARABI} fill="none" stroke="#D6CDB9" strokeWidth="5" strokeLinecap="round" />

          {/* the way from the village into town */}
          <path d={ROUTE} fill="none" stroke="#1B332A" strokeWidth="4" strokeLinecap="round" strokeDasharray="2 10" className="map-route" />

          {/* road names */}
          <g className="hidden sm:inline" fontSize="14" fontWeight="700" fill="#7A5E2E">
            <text dy="-10"><textPath href="#road-kuldzha" startOffset="77%">{m.roads.kuldzha}</textPath></text>
            <text dy="-10"><textPath href="#road-voad" startOffset="8%">{m.roads.voad}</textPath></text>
            <text x="30" y="388" fill="#8E8572">{m.roads.toleBi}</text>
            <text x="30" y="460" fill="#8E8572">{m.roads.alFarabi}</text>
          </g>

          {/* north arrow */}
          <g transform="translate(756 46)">
            <circle r="20" fill="#FFFFFF" opacity="0.85" />
            <path d="M 0 -13 L 6 6 L 0 2 L -6 6 Z" fill="#1B332A" />
            <text y="17" textAnchor="middle" fontSize="9" fontWeight="700" fill="#1B332A">N</text>
          </g>

          {/* numbered points */}
          {POINTS.map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`} filter="url(#pin-shadow)">
              <circle r="17" fill="#1B332A" stroke="#F2D9A2" strokeWidth="3" />
              <text y="6.5" textAnchor="middle" fontSize="18" fontWeight="800" fill="#F2D9A2">{i + 1}</text>
            </g>
          ))}

          {/* the village */}
          <g transform={`translate(${VILLAGE[0]} ${VILLAGE[1]})`}>
            <circle r="34" fill="#C9A96E" opacity="0.25" className="map-pulse" />
            <g filter="url(#pin-shadow)">
              <path d="M 0 16 C -14 -2 -20 -10 -20 -22 A 20 20 0 1 1 20 -22 C 20 -10 14 -2 0 16 Z" fill="#C9A96E" stroke="#fff" strokeWidth="3" />
              <circle cy="-22" r="7" fill="#fff" />
            </g>
            <g transform="translate(0 -66)">
              <rect x="-82" y="-19" width="164" height="34" rx="17" fill="#1B332A" />
              <text y="5" textAnchor="middle" fontSize="18" fontWeight="800" fill="#F6F4EF">{m.village}</text>
            </g>
          </g>
        </svg>
        <figcaption className="absolute left-3 top-2 text-[10px] sm:text-[11px] text-[#6B6F68]">{m.note}</figcaption>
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
