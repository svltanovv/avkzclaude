import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Box, Calendar, Check, Eye, EyeOff, FileDown, Image as ImageIcon, Layers, Maximize2, X } from 'lucide-react'
import type { Translations } from '../i18n/translations'
import { FLOORPLAN_VARIANTS, type RoomZone } from '../data/floorplans'
import { BOOKLET_FILENAME, BOOKLET_URL, buildWhatsAppUrl, type Lang } from '../utils/whatsapp'
import { WhatsAppIcon } from './WhatsAppIcon'
import { PLAN_ROOMS } from '../data/plans3d'

const Plan3DViewer = lazy(() => import('./Plan3DViewer'))

interface FloorplansSectionProps {
  lang: Lang
  t: Translations
  onBookViewingClick: (context: string) => void
}

const ZONE_RING: Record<RoomZone, { ring: string; dot: string }> = {
  living: { ring: 'border-[#C9A96E]/80 text-[#F3DFB8]', dot: 'bg-[#C9A96E]' },
  bedroom: { ring: 'border-[#6FA38B]/85 text-[#CFE9DC]', dot: 'bg-[#5A9278]' },
  wet: { ring: 'border-[#6AC1D4]/85 text-[#D2F0F7]', dot: 'bg-[#5BB3C7]' },
  utility: { ring: 'border-white/45 text-[#E5E3DD]', dot: 'bg-[#9A9C96]' },
  terrace: { ring: 'border-[#D5B883]/85 text-[#F6E4C1]', dot: 'bg-[#B8955A]' },
  mezzanine: { ring: 'border-[#F0D39A] text-[#FFF1D6]', dot: 'bg-[#E6D1A7]' },
}

export function FloorplansSection({ lang, t, onBookViewingClick }: FloorplansSectionProps) {
  const [activeId, setActiveId] = useState<string>(FLOORPLAN_VARIANTS[0].id)
  const [activeRoomId, setActiveRoomId] = useState<string | null>(null)
  const [showPins, setShowPins] = useState<boolean>(true)
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false)
  const [view, setView] = useState<'2d' | '3d'>('3d')
  const sectionRef = useRef<HTMLElement>(null)
  // load three.js only when the visitor gets close to the layouts
  const [nearView, setNearView] = useState(false)
  useEffect(() => {
    const el = sectionRef.current
    if (!el || nearView) return
    if (!('IntersectionObserver' in window)) { setNearView(true); return }
    const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) setNearView(true) }, { rootMargin: '600px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [nearView])
  const [room3d, setRoom3d] = useState<string | null>(null)

  const activePlan =
    FLOORPLAN_VARIANTS.find((plan) => plan.id === activeId) ?? FLOORPLAN_VARIANTS[0]

  const isKz = lang === 'kz'
  const has3d = Boolean(activePlan.model3d)
  const show3d = has3d && view === '3d'
  const planTitle = isKz ? activePlan.titleKz : activePlan.titleRu
  const planBadge = isKz ? activePlan.badgeKz : activePlan.badgeRu
  const planSummary = isKz ? activePlan.summaryKz : activePlan.summaryRu
  const planHighlights = isKz ? activePlan.highlightsKz : activePlan.highlightsRu
  const terraceLabel = isKz ? activePlan.terraceLabelKz : activePlan.terraceLabelRu

  useEffect(() => {
    if (!isLightboxOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsLightboxOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isLightboxOpen])

  const waText = isKz
    ? `Сәлеметсіз бе! Apple Village коттедж қалашығындағы «${activePlan.tabKz}» жоспарлау нұсқасы қызықтырады. Толығырақ сызбаларды жібере аласыз ба?`
    : `Здравствуйте! Понравился вариант планировки «${activePlan.tabRu}» в КГ Apple Village. Подскажите подробнее и отправьте чертежи.`

  const renderPlanStage = (large: boolean) => (
    <div className="relative rounded-2xl overflow-hidden border border-[#C9A96E]/25 bg-[#111513] shadow-2xl">
      <img
        src={activePlan.image}
        alt={planTitle}
        loading="lazy"
        onClick={() => {
          if (!large) setIsLightboxOpen(true)
        }}
        className={`w-full h-auto block select-none transition-transform duration-500 ${
          large ? '' : 'cursor-zoom-in'
        }`}
      />

      {/* Interactive numbered room pins */}
      {showPins &&
        activePlan.rooms.map((room) => {
          const isSelected = activeRoomId === room.id
          const zoneStyle = ZONE_RING[room.zone]
          const roomName = isKz ? room.nameKz : room.nameRu

          // Keep floating tooltip inside viewport edges
          const tooltipVertical = room.py < 22 ? 'top-full mt-2' : 'bottom-full mb-2'
          const tooltipHorizontal =
            room.px < 20
              ? 'left-0'
              : room.px > 80
                ? 'right-0'
                : 'left-1/2 -translate-x-1/2'

          return (
            <div
              key={room.id}
              style={{ left: `${room.px}%`, top: `${room.py}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 ${
                isSelected ? 'z-30' : 'z-10 hover:z-20'
              }`}
            >
              <button
                type="button"
                onMouseEnter={() => setActiveRoomId(room.id)}
                onMouseLeave={() => setActiveRoomId(null)}
                onClick={(e) => {
                  e.stopPropagation()
                  setActiveRoomId((prev) => (prev === room.id ? null : room.id))
                }}
                aria-label={`${room.num}. ${roomName}`}
                className={`relative flex items-center justify-center rounded-full border backdrop-blur-md font-bold transition-all duration-200 cursor-pointer ${
                  large ? 'w-7 h-7 sm:w-8 sm:h-8 text-xs' : 'w-5 h-5 sm:w-6 sm:h-6 text-[10px] sm:text-[11px]'
                } ${
                  isSelected
                    ? 'bg-[#C9A96E] border-[#F6E4C1] text-[#111513] scale-125 shadow-[0_0_20px_rgba(201,169,110,0.75)]'
                    : `bg-[#111513]/80 ${zoneStyle.ring} hover:scale-110 hover:bg-[#1B221E]`
                }`}
              >
                {room.num}
              </button>

              {isSelected && (
                <div
                  className={`pointer-events-none absolute ${tooltipVertical} ${tooltipHorizontal} whitespace-nowrap rounded-xl border border-[#C9A96E]/55 bg-[#111513]/95 backdrop-blur-md px-3 py-1.5 shadow-xl`}
                >
                  <div className="text-[11px] sm:text-xs font-semibold text-[#F6F4EF] leading-tight">
                    {roomName}
                  </div>
                </div>
              )}
            </div>
          )
        })}

      {/* Subtle bottom-left 2.5D pill */}
      <div className="pointer-events-none absolute bottom-3 left-3 hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#111513]/80 backdrop-blur-md border border-white/12 px-3 py-1 text-[10px] tracking-[0.12em] uppercase text-[#D8D4CC]">
        <span className="w-1.5 h-1.5 rounded-full bg-[#C9A96E]" />
        <span>2.5D Cutaway · Apple Village</span>
      </div>
    </div>
  )

  return (
    <section ref={sectionRef} id="floorplans" className="py-16 sm:py-24 bg-[#141816] text-[#F6F4EF]">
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
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 mb-7">
          {FLOORPLAN_VARIANTS.map((variant, idx) => {
            const selected = variant.id === activePlan.id
            return (
              <button
                key={variant.id}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setActiveId(variant.id)
                  setActiveRoomId(null)
                  setRoom3d(null)
                }}
                data-track={`floorplan_tab_${variant.id}`}
                className={`group relative flex items-center gap-3 rounded-2xl px-3.5 sm:px-4 py-3 sm:py-3.5 text-left border-2 transition-all duration-200 cursor-pointer ${
                  selected
                    ? 'btn-cta border-[#F6E4C1]/80'
                    : 'bg-white/[0.05] text-[#F1ECE2] border-[#C9A96E]/40 hover:border-[#D5B883] hover:bg-[#C9A96E]/12 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_-8px_rgba(201,169,110,0.55)]'
                }`}
              >
                <span
                  className={`grid place-items-center shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-full font-display text-sm sm:text-base font-bold ${
                    selected ? 'bg-[#141816] text-[#F2D9A2]' : 'bg-[#C9A96E]/15 text-[#E6C98F] ring-1 ring-[#C9A96E]/50 group-hover:bg-[#C9A96E]/30'
                  }`}
                >
                  0{idx + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] sm:text-[15px] font-semibold leading-tight">
                    {isKz ? variant.tabKz : variant.tabRu}
                  </span>
                  {variant.model3d && (
                    <span
                      className={`mt-1 inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                        selected ? 'bg-[#141816]/85 text-[#F2D9A2]' : 'bg-[#C9A96E]/20 text-[#E6C98F]'
                      }`}
                    >
                      <Box className="w-3 h-3" />
                      3D
                    </span>
                  )}
                </span>
              </button>
            )
          })}
        </div>

        {/* Main Interactive 2.5D Render + Room Explication Card */}
        <div className="relative rounded-3xl border border-white/12 bg-gradient-to-br from-[#1A211D] via-[#141917] to-[#101412] p-4 sm:p-7 lg:p-9 overflow-hidden">
          <div className="relative z-10 grid lg:grid-cols-12 gap-7 lg:gap-8 items-start">
            {/* Left: Photorealistic 2.5D Cutaway Floorplan */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D5B883]">
                  {planBadge}
                </span>

                <div className="flex items-center gap-2">
                  {has3d && (
                    <div className="flex rounded-full border border-[#C9A96E]/40 bg-white/[0.04] p-0.5" role="group" aria-label="2.5D / 3D">
                      {(['3d', '2d'] as const).map((v) => (
                        <button
                          key={v}
                          type="button"
                          aria-pressed={view === v}
                          onClick={() => setView(v)}
                          data-track={`floorplan_view_${v}`}
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                            view === v ? 'bg-[#C9A96E] text-[#141816]' : 'text-[#E6D1A7] hover:bg-white/[0.08]'
                          }`}
                        >
                          {v === '2d' ? <ImageIcon className="w-3.5 h-3.5" /> : <Box className="w-3.5 h-3.5" />}
                          <span>{v === '2d' ? t.floorplans.render25d : t.floorplans.model3d}</span>
                        </button>
                      ))}
                    </div>
                  )}
                  {!show3d && (<>
                  <button
                    type="button"
                    onClick={() => setShowPins((prev) => !prev)}
                    data-track="floorplan_toggle_pins"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] px-3 py-1.5 text-[11px] font-medium text-[#E4DFD5] transition-colors cursor-pointer"
                  >
                    {showPins ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5 text-[#D5B883]" />
                        <span>{t.floorplans.hidePins}</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5 text-[#D5B883]" />
                        <span>{t.floorplans.showPins}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsLightboxOpen(true)}
                    data-track="floorplan_zoom_25d"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A96E]/35 bg-[#C9A96E]/10 hover:bg-[#C9A96E]/20 px-3 py-1.5 text-[11px] font-medium text-[#E6D1A7] transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>{t.floorplans.zoomBtn}</span>
                  </button>
                  </>)}
                </div>
              </div>

              {show3d ? (
                <Suspense
                  fallback={
                    <div className="h-[62vh] min-h-[380px] max-h-[620px] rounded-2xl border border-[#C9A96E]/25 bg-[#111513] grid place-items-center text-sm text-[#B7B5AE]">
                      {t.floorplans.model3dLoading}
                    </div>
                  }
                >
                  {nearView && activePlan.model3d && (
                    <Plan3DViewer planId={activePlan.model3d} lang={lang} selectedId={room3d} onSelect={setRoom3d} />
                  )}
                </Suspense>
              ) : (
                renderPlanStage(false)
              )}
              {has3d && (
                <p className="text-[11px] text-[#8E918B]">
                  {show3d ? t.floorplans.model3dNote : t.floorplans.model3dPromo}
                </p>
              )}

              {/* Legend + Hint */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-0.5">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-[#B7B5AE]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#C9A96E]" />
                    {t.floorplans.legendLiving}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#5A9278]" />
                    {t.floorplans.legendBedroom}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#5BB3C7]" />
                    {t.floorplans.legendWet}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#E6D1A7]" />
                    {t.floorplans.legendTerrace}
                  </span>
                </div>
                <span className="text-[11px] text-[#8E918B]">{t.floorplans.blueprintHint}</span>
              </div>
            </div>

            {/* Right: Plan Details, Interactive Room Explication & Actions */}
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
                    157 м²
                  </div>
                  <div className="text-[10px] text-[#B7B5AE] mt-0.5 leading-tight">
                    {terraceLabel}
                  </div>
                </div>
                <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3 flex items-center">
                  <div className="text-xs sm:text-[13px] font-semibold text-[#F6F4EF] leading-snug">
                    {isKz ? activePlan.bedroomsKz : activePlan.bedroomsRu}
                  </div>
                </div>
                <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3 flex items-center">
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
                {show3d ? (
                <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs">
                  {(activePlan.model3d ? PLAN_ROOMS[activePlan.model3d] : []).map((room) => {
                    const active = room3d === room.id
                    return (
                      <button
                        key={room.id}
                        type="button"
                        onClick={() => setRoom3d((prev) => (prev === room.id ? null : room.id))}
                        className={`flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-left transition-colors cursor-pointer min-w-0 ${
                          active ? 'bg-[#C9A96E]/22 text-white ring-1 ring-[#C9A96E]/45' : 'text-[#D4D0C8]/85 hover:bg-white/6'
                        }`}
                      >
                        <span
                          className={`inline-flex items-center justify-center min-w-4 h-4 px-0.5 rounded-full text-[9px] font-bold shrink-0 ${
                            active ? 'bg-[#C9A96E] text-[#111513]' : 'bg-white/10 text-[#D5B883]'
                          }`}
                        >
                          {room.id}
                        </span>
                        <span className="truncate">{isKz ? room.nameKz : room.nameRu}</span>
                      </button>
                    )
                  })}
                </div>
                ) : (
                <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs">
                  {activePlan.rooms.map((room) => {
                    const active = activeRoomId === room.id
                    return (
                      <button
                        key={room.id}
                        type="button"
                        onMouseEnter={() => {
                          setShowPins(true)
                          setActiveRoomId(room.id)
                        }}
                        onMouseLeave={() => setActiveRoomId(null)}
                        onClick={() => {
                          setShowPins(true)
                          setActiveRoomId((prev) => (prev === room.id ? null : room.id))
                        }}
                        className={`flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#C9A96E]/22 text-white ring-1 ring-[#C9A96E]/45'
                            : 'text-[#D4D0C8]/85 hover:bg-white/6'
                        }`}
                      >
                        <span className="inline-flex items-center gap-1.5 min-w-0">
                          <span
                            className={`inline-flex items-center justify-center w-4 h-4 rounded-full text-[9px] font-bold shrink-0 ${
                              active
                                ? 'bg-[#C9A96E] text-[#111513]'
                                : 'bg-white/10 text-[#D5B883]'
                            }`}
                          >
                            {room.num}
                          </span>
                          <span className="truncate">{isKz ? room.nameKz : room.nameRu}</span>
                        </span>
                      </button>
                    )
                  })}
                </div>
                )}
              </div>

              {/* Actions */}
              <div className="space-y-2.5 pt-1">
                <a
                  href={buildWhatsAppUrl(waText, lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="whatsapp_floorplans"
                  className="btn-wa w-full inline-flex items-center justify-center gap-2 rounded-full text-sm px-6 py-3.5"
                >
                  <WhatsAppIcon className="w-[18px] h-[18px]" />
                  <span>{t.floorplans.ctaWhatsApp}</span>
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => onBookViewingClick(`floorplan_${activePlan.id}`)}
                    data-track="floorplan_book_viewing"
                    className="btn-cta inline-flex items-center justify-center gap-2 rounded-full text-xs sm:text-sm px-4 py-3 cursor-pointer"
                  >
                    <Calendar className="w-4 h-4" />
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

      {/* Fullscreen 2.5D Lightbox Modal */}
      {isLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={planTitle}
          onClick={() => setIsLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-black/88 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl space-y-3"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-[11px] uppercase tracking-[0.16em] text-[#C9A96E] font-semibold">
                  {planBadge}
                </div>
                <div className="font-display text-lg sm:text-2xl text-[#F6F4EF]">
                  {planTitle}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowPins((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/8 hover:bg-white/15 px-3.5 py-2 text-xs text-[#F6F4EF] transition-colors cursor-pointer"
                >
                  {showPins ? <EyeOff className="w-4 h-4 text-[#D5B883]" /> : <Eye className="w-4 h-4 text-[#D5B883]" />}
                  <span className="hidden sm:inline">
                    {showPins ? t.floorplans.hidePins : t.floorplans.showPins}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(false)}
                  aria-label="Close"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-white/8 hover:bg-white/15 text-[#F6F4EF] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            {renderPlanStage(true)}
          </div>
        </div>
      )}
    </section>
  )
}
