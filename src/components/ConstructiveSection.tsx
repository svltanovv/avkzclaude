import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Check, ChevronRight, Flame, Hammer, Trees } from 'lucide-react'
import type { Translations } from '../i18n/translations'
import terraceViewImg from '../assets/photos/terrace-view.webp'
import cottageFacadeImg from '../assets/photos/cottage-facade.webp'
import bbqZoneImg from '../assets/photos/bbq-zone.webp'
import landscapingImg from '../assets/photos/landscaping-irrigation.webp'
import courtyardWindowImg from '../assets/photos/courtyard-window.webp'
import villageAerialImg from '../assets/photos/village-aerial.webp'

interface ConstructiveSectionProps {
  lang: 'ru' | 'kz'
  t: Translations
}

type TabKey = 'plot' | 'structure' | 'prefinish'
const TABS: TabKey[] = ['plot', 'structure', 'prefinish']
const TAB_ICONS = { plot: Trees, structure: Hammer, prefinish: Flame } as const

// photos on the orbit, each belongs to one tab
const ORBIT: Array<{ src: string; tab: TabKey }> = [
  { src: terraceViewImg, tab: 'plot' },
  { src: cottageFacadeImg, tab: 'structure' },
  { src: courtyardWindowImg, tab: 'prefinish' },
  { src: landscapingImg, tab: 'plot' },
  { src: villageAerialImg, tab: 'structure' },
  { src: bbqZoneImg, tab: 'plot' },
]
const STEP = (Math.PI * 2) / ORBIT.length
const FRONT = Math.PI / 2 // angle at which a photo is nearest to the viewer
const AUTO_MS = 3400 // the next photo of the chosen tab comes to the center every 3.4 s
const HOLD_MS = 9000 // after a tap the chosen photo stays in the center this long

export function ConstructiveSection({ t }: ConstructiveSectionProps) {
  const [activeTab, setActiveTab] = useState<TabKey>('plot')
  const stageRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([])
  const api = useRef<{ goTo: (i: number, hold: boolean) => void; front: () => number } | null>(null)
  const activeRef = useRef<TabKey>('plot')

  const content: Record<TabKey, { label: string; title: string; items: string[] }> = {
    plot: { label: t.constructive.tabs.plot, title: t.constructive.plotTitle, items: t.constructive.plotItems },
    structure: { label: t.constructive.tabs.structure, title: t.constructive.structureTitle, items: t.constructive.structureItems },
    prefinish: { label: t.constructive.tabs.prefinish, title: t.constructive.prefinishTitle, items: t.constructive.prefinishItems },
  }
  const current = content[activeTab]

  // orbit: photos fly in from the screen edges when the block appears; then, one by one,
  // the photos of the chosen tab come to the center and stop there
  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let base = FRONT
    let target: number | null = null
    let frontIdx = 0
    let entered = reduce ? 1 : 0 // 0 = far outside the screen, 1 = on the orbit
    let visible = false
    let hover = false
    let holdUntil = 0
    let nextAuto = 0
    let raf = 0
    let last = performance.now()

    const place = () => {
      const w = stage.clientWidth
      const h = stage.clientHeight
      const rx = Math.min(w * 0.38, 440)
      const ry = h * 0.17
      const e = 1 - Math.pow(1 - entered, 3)
      const spread = 1 + (1 - e) * 2.6
      ORBIT.forEach((_, i) => {
        const el = cardRefs.current[i]
        if (!el) return
        const a = base + i * STEP
        const depth = (Math.sin(a) + 1) / 2 // 0 back … 1 front
        const x = Math.cos(a) * rx * spread
        const y = Math.sin(a) * ry - (1 - e) * 40
        const s = 0.46 + Math.pow(depth, 1.7) * 0.64 // the center photo is clearly the biggest
        el.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${s.toFixed(3)})`
        el.style.zIndex = String(Math.round(depth * 100))
        el.style.opacity = String(Math.min(1, e * 1.4) * (0.35 + Math.pow(depth, 1.5) * 0.65))
        el.dataset.front = String(i === frontIdx && target === null && depth > 0.98)
      })
    }

    const goTo = (i: number, hold: boolean) => {
      frontIdx = i
      const want = FRONT - i * STEP
      const from = target ?? base
      // nearest equivalent angle, so the orbit turns the short way
      const d = ((((want - from) % (Math.PI * 2)) + Math.PI * 3) % (Math.PI * 2)) - Math.PI
      target = from + d
      const now = performance.now()
      if (hold) holdUntil = now + HOLD_MS
      nextAuto = Math.max(holdUntil, now + AUTO_MS)
    }

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (!visible) return
      if (entered < 1) entered = Math.min(1, entered + dt / 1.5)
      if (target !== null) {
        base += (target - base) * Math.min(1, dt * 5)
        if (Math.abs(target - base) < 0.002) { base = target; target = null }
      } else if (!reduce && !hover && entered >= 1 && now >= nextAuto) {
        // next photo of the chosen tab (tabs with one photo simply stay)
        const mine = ORBIT.map((o, i) => (o.tab === activeRef.current ? i : -1)).filter((i) => i >= 0)
        const k = mine.indexOf(frontIdx)
        const next = mine[(k + 1) % mine.length]
        if (next !== undefined && next !== frontIdx) goTo(next, false)
        else nextAuto = now + AUTO_MS
      }
      place()
    }

    api.current = { goTo, front: () => frontIdx }

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting
        if (!visible && entered < 1) entered = 0
        if (visible) nextAuto = Math.max(nextAuto, performance.now() + AUTO_MS)
        last = performance.now()
      },
      { threshold: 0.15 },
    )
    io.observe(stage)
    // only a mouse pauses the orbit; on phones a tap must not freeze it
    const enter = (e: PointerEvent) => { if (e.pointerType === 'mouse') hover = true }
    const leave = () => { hover = false }
    stage.addEventListener('pointerenter', enter)
    stage.addEventListener('pointerleave', leave)
    place()
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      stage.removeEventListener('pointerenter', enter)
      stage.removeEventListener('pointerleave', leave)
      api.current = null
    }
  }, [])

  /** tab tapped: its photo comes to the center (tapping the same tab again shows its next photo) */
  const chooseTab = (tab: TabKey) => {
    const mine = ORBIT.map((o, i) => (o.tab === tab ? i : -1)).filter((i) => i >= 0)
    const front = api.current?.front() ?? -1
    const k = mine.indexOf(front)
    const i = tab === activeRef.current && k >= 0 ? mine[(k + 1) % mine.length] : mine[0]
    activeRef.current = tab
    setActiveTab(tab)
    api.current?.goTo(i, true)
  }
  /** photo tapped: it comes to the center and its tab opens */
  const choosePhoto = (i: number) => {
    activeRef.current = ORBIT[i].tab
    setActiveTab(ORBIT[i].tab)
    api.current?.goTo(i, true)
  }

  return (
    <section id="constructive" className="py-16 sm:py-24 bg-[#F6F4EF] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl space-y-3 mb-2 sm:mb-4">
          <p className="text-xs tracking-[0.2em] uppercase text-[#8A6D3B] font-semibold">
            {t.constructive.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] text-[#171A18]">
            {t.constructive.title}
          </h2>
        </div>

        {/* Orbit gallery */}
        <div
          ref={stageRef}
          className="relative h-[250px] sm:h-[310px] lg:h-[330px] select-none"
          aria-label={t.constructive.eyebrow}
        >
          <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[78%] max-w-[900px] h-[42%] rounded-[50%] border border-dashed border-[#C9A96E]/40" />
          {ORBIT.map((o, i) => {
            const on = o.tab === activeTab
            return (
              <button
                key={o.src}
                type="button"
                ref={(el) => { cardRefs.current[i] = el }}
                onClick={() => choosePhoto(i)}
                aria-label={content[o.tab].label}
                data-track={`constructive_orbit_${o.tab}`}
                style={{ transform: 'translate(-50%, -50%) translateX(140vw)', opacity: 0 }}
                className={`orbit-card absolute left-1/2 top-1/2 w-[170px] sm:w-[240px] lg:w-[290px] aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer will-change-transform transition-[box-shadow,filter] duration-500 ring-1 ring-white/70 shadow-[0_16px_36px_-16px_rgba(20,24,22,0.55)] ${
                  on ? '' : 'grayscale-[55%] brightness-90'
                }`}
              >
                <img src={o.src} alt="" loading="lazy" decoding="async" draggable={false} className="w-full h-full object-cover" />
              </button>
            )
          })}
        </div>

        {/* Tabs */}
        <div className="grid grid-cols-3 gap-2 sm:gap-3 max-w-3xl mx-auto mt-2 sm:mt-4">
          {TABS.map((key) => {
            const Icon = TAB_ICONS[key]
            const isActive = activeTab === key
            return (
              <button
                key={key}
                type="button"
                aria-pressed={isActive}
                onClick={() => chooseTab(key)}
                data-track={`constructive_tab_${key}`}
                style={isActive ? undefined : ({ '--tap-bg': '#FFFFFF', '--tap-delay': `${TABS.indexOf(key) * 1.6}s` } as CSSProperties)}
                className={`relative flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 rounded-2xl sm:rounded-full px-2 sm:px-4 py-2.5 sm:py-3 text-[11px] sm:text-sm text-center leading-tight cursor-pointer transition-all ${
                  isActive
                    ? 'btn-cta'
                    : 'tap-me text-[#2A2E2B] font-semibold'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? '' : 'text-[#8A6D3B]'}`} />
                <span>{content[key].label}</span>
                {!isActive && (
                  <span className="tap-arrow absolute -top-2 -right-1.5 sm:static grid place-items-center w-6 h-6 rounded-full bg-[#C9A96E] text-[#141816] shadow-[0_0_12px_rgba(201,169,110,0.7)]">
                    <ChevronRight className="w-3.5 h-3.5" strokeWidth={3} />
                  </span>
                )}
              </button>
            )
          })}
        </div>

        {/* Short facts for the chosen tab */}
        <div key={activeTab} className="fade-up max-w-3xl mx-auto mt-5 sm:mt-7">
          <h3 className="font-display text-xl sm:text-2xl lg:text-[28px] leading-snug text-[#171A18] text-center">
            {current.title}
          </h3>
          <ul className="mt-4 grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
            {current.items.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm sm:text-[15px] font-semibold text-[#1F2421]">
                <span className="mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1B332A] text-[#F2D9A2] shrink-0">
                  <Check className="w-3 h-3" strokeWidth={3} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
