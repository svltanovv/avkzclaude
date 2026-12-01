import { useState } from 'react'
import { Calendar, Check, FileDown, Layers } from 'lucide-react'
import type { Translations } from '../i18n/translations'
import { FLOORPLAN_VARIANTS, type RoomZone } from '../data/floorplans'
import { BOOKLET_FILENAME, BOOKLET_URL, buildWhatsAppUrl, type Lang } from '../utils/whatsapp'
import { WhatsAppIcon } from './WhatsAppIcon'

interface FloorplansSectionProps {
  lang: Lang
  t: Translations
  onBookViewingClick: (context: string) => void
}

const ZONE_COLORS: Record<RoomZone, { fill: string; activeFill: string; stroke: string; dot: string }> = {
  living: {
    fill: 'rgba(201, 169, 110, 0.14)',
    activeFill: 'rgba(201, 169, 110, 0.34)',
    stroke: '#C9A96E',
    dot: 'bg-[#C9A96E]',
  },
  bedroom: {
    fill: 'rgba(42, 77, 62, 0.42)',
    activeFill: 'rgba(54, 108, 84, 0.72)',
    stroke: '#6FA38B',
    dot: 'bg-[#5A9278]',
  },
  wet: {
    fill: 'rgba(41, 108, 122, 0.30)',
    activeFill: 'rgba(52, 138, 156, 0.56)',
    stroke: '#6AC1D4',
    dot: 'bg-[#5BB3C7]',
  },
  utility: {
    fill: 'rgba(255, 255, 255, 0.05)',
    activeFill: 'rgba(255, 255, 255, 0.16)',
    stroke: '#8B8E8A',
    dot: 'bg-[#8B8E8A]',
  },
  terrace: {
    fill: 'rgba(184, 149, 90, 0.07)',
    activeFill: 'rgba(184, 149, 90, 0.22)',
    stroke: '#B8955A',
    dot: 'bg-[#B8955A]',
  },
  mezzanine: {
    fill: 'rgba(213, 184, 131, 0.24)',
    activeFill: 'rgba(213, 184, 131, 0.46)',
    stroke: '#E6D1A7',
    dot: 'bg-[#E6D1A7]',
  },
}

export function FloorplansSection({ lang, t, onBookViewingClick }: FloorplansSectionProps) {
  const [activeId, setActiveId] = useState<string>(FLOORPLAN_VARIANTS[0].id)
  const [hoveredRoomId, setHoveredRoomId] = useState<string | null>(null)

  const activePlan =
    FLOORPLAN_VARIANTS.find((plan) => plan.id === activeId) ?? FLOORPLAN_VARIANTS[0]

  const isKz = lang === 'kz'
  const planTitle = isKz ? activePlan.titleKz : activePlan.titleRu
  const planBadge = isKz ? activePlan.badgeKz : activePlan.badgeRu
  const planSummary = isKz ? activePlan.summaryKz : activePlan.summaryRu
  const planHighlights = isKz ? activePlan.highlightsKz : activePlan.highlightsRu

  const waText = isKz
    ? `Сәлеметсіз бе! Apple Village коттедж қалашығындағы «${activePlan.tabKz}» (${activePlan.totalAreaLabel}) жоспарлау нұсқасы қызықтырады. Толығырақ сызбаларды жібере аласыз ба?`
    : `Здравствуйте! Понравился вариант планировки «${activePlan.tabRu}» (${activePlan.totalAreaLabel}) в КГ Apple Village. Подскажите подробнее и отправьте чертежи.`

  return (
    <section id="floorplans" className="py-16 sm:py-24 bg-[#141816] text-[#F6F4EF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs tracking-[0.2em] uppercase text-[#C9A96E] font-semibold">
              {t.floorplans.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] text-[#F6F4EF]">
              {t.floorplans.title}
            </h2>
            <p className="text-sm sm:text-base text-[#D8D4CC]/80 leading-relaxed">
              {t.floorplans.subtitle}
            </p>
          </div>
          <span className="inline-flex items-center gap-2 self-start lg:self-end rounded-full border border-[#C9A96E]/35 bg-[#C9A96E]/10 px-4 py-1.5 text-xs font-medium text-[#E6D1A7]">
            <Layers className="w-3.5 h-3.5" />
            <span>{t.floorplans.badge}</span>
          </span>
        </div>

        {/* Variant Switcher Tabs */}
        <div className="flex flex-wrap gap-2 mb-7">
          {FLOORPLAN_VARIANTS.map((variant, idx) => {
            const selected = variant.id === activePlan.id
            return (
              <button
                key={variant.id}
                type="button"
                onClick={() => {
                  setActiveId(variant.id)
                  setHoveredRoomId(null)
                }}
                data-track={`floorplan_tab_${variant.id}`}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                  selected
                    ? 'bg-[#C9A96E] text-[#141816] border-[#C9A96E] font-semibold shadow-md'
                    : 'bg-white/[0.04] text-[#E4DFD5] border-white/12 hover:border-[#C9A96E]/50 hover:bg-white/[0.08]'
                }`}
              >
                <span
                  className={`text-[11px] font-bold ${
                    selected ? 'text-[#141816]/75' : 'text-[#C9A96E]'
                  }`}
                >
                  0{idx + 1}
                </span>
                <span>{isKz ? variant.tabKz : variant.tabRu}</span>
              </button>
            )
          })}
        </div>

        {/* Main Interactive Blueprint + Room Explication Card */}
        <div className="relative rounded-3xl border border-white/12 bg-gradient-to-br from-[#1A211D] via-[#151A17] to-[#111513] p-5 sm:p-8 lg:p-10 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.055]"
            style={{
              backgroundImage:
                'linear-gradient(to right, #C9A96E 1px, transparent 1px), linear-gradient(to bottom, #C9A96E 1px, transparent 1px)',
              backgroundSize: '32px 32px',
            }}
          />

          <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-start">
            {/* Left: Interactive Architectural Vector Blueprint */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D5B883]">
                  {planBadge}
                </span>
                <span className="text-[11px] text-[#A8A69F]">
                  {t.floorplans.blueprintHint}
                </span>
              </div>

              <div className="rounded-2xl border border-[#C9A96E]/25 bg-[#0F1311]/90 p-3 sm:p-5 overflow-x-auto">
                <svg
                  viewBox="0 0 640 412"
                  className="w-full h-auto min-w-[460px] select-none"
                  role="img"
                  aria-label={planTitle}
                >
                  {/* Exterior Architectural Outline */}
                  <rect
                    x="18"
                    y="14"
                    width="604"
                    height="384"
                    rx="4"
                    fill="none"
                    stroke="#C9A96E"
                    strokeOpacity="0.2"
                    strokeWidth="1"
                  />

                  {activePlan.rooms.map((room) => {
                    const isHovered = hoveredRoomId === room.id
                    const colors = ZONE_COLORS[room.zone]
                    const label = isKz ? room.nameKz : room.nameRu
                    const cx = room.x + room.w / 2
                    const cy = room.y + room.h / 2
                    const isNarrow = room.w < 78

                    return (
                      <g
                        key={room.id}
                        onMouseEnter={() => setHoveredRoomId(room.id)}
                        onMouseLeave={() => setHoveredRoomId(null)}
                        onClick={() =>
                          setHoveredRoomId((prev) => (prev === room.id ? null : room.id))
                        }
                        className="cursor-pointer transition-all"
                      >
                        <rect
                          x={room.x}
                          y={room.y}
                          width={room.w}
                          height={room.h}
                          fill={isHovered ? colors.activeFill : colors.fill}
                          stroke={colors.stroke}
                          strokeWidth={isHovered ? 2 : 1.1}
                          strokeOpacity={isHovered ? 1 : 0.65}
                          strokeDasharray={room.dashed ? '5 4' : undefined}
                        />
                        <text
                          x={cx}
                          y={cy - 4}
                          textAnchor="middle"
                          fill="#F6F4EF"
                          fontSize={isNarrow ? '8.5' : '10.5'}
                          fontWeight="600"
                          fontFamily="Manrope, sans-serif"
                        >
                          {label}
                        </text>
                        <text
                          x={cx}
                          y={cy + 11}
                          textAnchor="middle"
                          fill="#D5B883"
                          fontSize={isNarrow ? '8.5' : '10'}
                          fontWeight="500"
                          fontFamily="Manrope, sans-serif"
                        >
                          {room.area}
                        </text>
                      </g>
                    )
                  })}
                </svg>
              </div>

              {/* Legend */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-[#B7B5AE]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#C9A96E]" />
                  {t.floorplans.legendLiving}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#5A9278]" />
                  {t.floorplans.legendBedroom}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#5BB3C7]" />
                  {t.floorplans.legendWet}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs border border-dashed border-[#B8955A]" />
                  {t.floorplans.legendTerrace}
                </span>
              </div>
            </div>

            {/* Right: Plan Details, Room Explication & Actions */}
            <div className="lg:col-span-5 space-y-5">
              <div className="space-y-2.5">
                <h3 className="font-display text-2xl sm:text-[28px] text-[#F6F4EF] leading-snug">
                  {planTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[#D4D0C8]/80 leading-relaxed">
                  {planSummary}
                </p>
              </div>

              {/* Key Metrics Row */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3">
                  <div className="font-display text-base sm:text-lg text-[#D5B883]">
                    {activePlan.totalAreaLabel}
                  </div>
                  <div className="text-[10px] text-[#B7B5AE] mt-0.5">+32 м² терраса</div>
                </div>
                <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3">
                  <div className="text-xs sm:text-[13px] font-semibold text-[#F6F4EF] leading-snug">
                    {isKz ? activePlan.bedroomsKz : activePlan.bedroomsRu}
                  </div>
                </div>
                <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3">
                  <div className="text-xs sm:text-[13px] font-semibold text-[#F6F4EF] leading-snug">
                    {isKz ? activePlan.bathroomsKz : activePlan.bathroomsRu}
                  </div>
                </div>
              </div>

              {/* Highlights */}
              <ul className="space-y-2">
                {planHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-[#E4DFD5]/90">
                    <Check className="w-3.5 h-3.5 text-[#C9A96E] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Interactive Room Explication Grid */}
              <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 space-y-2.5">
                <div className="text-[11px] uppercase tracking-[0.16em] text-[#C9A96E] font-semibold">
                  {t.floorplans.explicationTitle}
                </div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
                  {activePlan.rooms.map((room) => {
                    const active = hoveredRoomId === room.id
                    return (
                      <button
                        key={room.id}
                        type="button"
                        onMouseEnter={() => setHoveredRoomId(room.id)}
                        onMouseLeave={() => setHoveredRoomId(null)}
                        onClick={() =>
                          setHoveredRoomId((prev) => (prev === room.id ? null : room.id))
                        }
                        className={`flex items-center justify-between gap-2 rounded-md px-1.5 py-1 text-left transition-colors cursor-pointer ${
                          active ? 'bg-[#C9A96E]/20 text-white' : 'text-[#D4D0C8]/85 hover:bg-white/5'
                        }`}
                      >
                        <span className="inline-flex items-center gap-1.5 truncate">
                          <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${ZONE_COLORS[room.zone].dot}`} />
                          <span className="truncate">{isKz ? room.nameKz : room.nameRu}</span>
                        </span>
                        <span className="font-semibold text-[#D5B883] shrink-0">{room.area}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-2.5 pt-1">
                <a
                  href={buildWhatsAppUrl(waText, lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="whatsapp_floorplans"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#C9A96E] hover:bg-[#D8BB84] text-[#141816] font-semibold text-sm px-6 py-3.5 transition-colors"
                >
                  <WhatsAppIcon className="w-[18px] h-[18px]" />
                  <span>{t.floorplans.ctaWhatsApp}</span>
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => onBookViewingClick(`floorplan_${activePlan.id}`)}
                    data-track="floorplan_book_viewing"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 hover:border-[#C9A96E]/60 hover:bg-white/5 text-[#F6F4EF] font-medium text-xs sm:text-sm px-4 py-3 transition-colors cursor-pointer"
                  >
                    <Calendar className="w-4 h-4 text-[#D5B883]" />
                    <span>{t.floorplans.ctaViewing}</span>
                  </button>

                  <a
                    href={BOOKLET_URL}
                    download={BOOKLET_FILENAME}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track="pdf_download_floorplans"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 hover:border-[#C9A96E]/60 hover:bg-white/5 text-[#F6F4EF] font-medium text-xs sm:text-sm px-4 py-3 transition-colors"
                  >
                    <FileDown className="w-4 h-4 text-[#D5B883]" />
                    <span>{t.floorplans.ctaBooklet}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
