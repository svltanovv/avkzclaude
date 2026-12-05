import { useEffect, useRef, useState } from 'react'
import { Check, Flame, Hammer, Trees } from 'lucide-react'
import type { Translations } from '../i18n/translations'
import terraceViewImg from '../assets/photos/terrace-view.jpg'
import cottageFacadeImg from '../assets/photos/cottage-facade.jpg'
import bbqZoneImg from '../assets/photos/bbq-zone.jpg'
import landscapingImg from '../assets/photos/landscaping-irrigation.jpg'
import courtyardWindowImg from '../assets/photos/courtyard-window.jpg'
import villageAerialImg from '../assets/photos/village-aerial.jpg'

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
const SPIN = (Math.PI * 2) / 48 // one slow turn in ~48 s

export function ConstructiveSection({ t }: ConstructiveSectionProps) {
  const [activeTab, setActiveTab] = useState<TabKey>('plot')
  const stageRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([])
  const turnTo = useRef<((tab: TabKey) => void) | null>(null)

  const content: Record<TabKey, { label: string; title: string; items: string[] }> = {
    plot: { label: t.constructive.tabs.plot, title: t.constructive.plotTitle, items: t.constructive.plotItems },
    structure: { label: t.constructive.tabs.structure, title: t.constructive.structureTitle, items: t.constructive.structureItems },
    prefinish: { label: t.constructive.tabs.prefinish, title: t.constructive.prefinishTitle, items: t.constructive.prefinishItems },
  }
  const current = content[activeTab]

  // orbit: photos fly in from the screen edges when the block appears, then circle slowly
  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let base = FRONT
    let target: number | null = null
    let entered = reduce ? 1 : 0 // 0 = far outside the screen, 1 = on the orbit
    let visible = false
    let paused = false
    let raf = 0
    let last = performance.now()

    const place = () => {
      const w = stage.clientWidth
      const h = stage.clientHeight
      const rx = Math.min(w * 0.36, 430)
      const ry = h * 0.2
      const e = 1 - Math.pow(1 - entered, 3)
      const spread = 1 + (1 - e) * 2.6
      ORBIT.forEach((_, i) => {
        const el = cardRefs.current[i]
        if (!el) return
        const a = base + i * STEP
        const depth = (Math.sin(a) + 1) / 2 // 0 back … 1 front
        const x = Math.cos(a) * rx * spread
        const y = Math.sin(a) * ry - (1 - e) * 40
        const s = 0.56 + depth * 0.44
        el.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${s.toFixed(3)})`
        el.style.zIndex = String(Math.round(depth * 100))
        el.style.setProperty('--depth', depth.toFixed(3))
        el.style.opacity = String(Math.min(1, e * 1.4) * (0.45 + depth * 0.55))
      })
    }

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (!visible) return
      if (entered < 1) entered = Math.min(1, entered + dt / 1.5)
      if (target !== null) {
        base += (target - base) * Math.min(1, dt * 4)
        if (Math.abs(target - base) < 0.002) { base = target; target = null }
      } else if (!reduce && !paused && entered >= 1) {
        base += SPIN * dt
      }
      place()
    }

    turnTo.current = (tab) => {
      const i = ORBIT.findIndex((o) => o.tab === tab)
      const want = FRONT - i * STEP
      // nearest equivalent angle, so the orbit turns the short way
      const from = target ?? base
      const d = ((((want - from) % (Math.PI * 2)) + Math.PI * 3) % (Math.PI * 2)) - Math.PI
      target = from + d
    }

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting
        if (!visible && entered < 1) entered = 0
        last = performance.now()
      },
      { threshold: 0.15 },
    )
    io.observe(stage)
    const pause = () => { paused = true }
    const resume = () => { paused = false }
    stage.addEventListener('pointerenter', pause)
    stage.addEventListener('pointerleave', resume)
    place()
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      stage.removeEventListener('pointerenter', pause)
      stage.removeEventListener('pointerleave', resume)
      turnTo.current = null
    }
  }, [])

  const choose = (tab: TabKey) => {
    setActiveTab(tab)
    turnTo.current?.(tab)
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
                onClick={() => choose(o.tab)}
                aria-label={content[o.tab].label}
                data-track={`constructive_orbit_${o.tab}`}
                style={{ transform: 'translate(-50%, -50%) translateX(140vw)', opacity: 0 }}
                className={`orbit-card absolute left-1/2 top-1/2 w-[150px] sm:w-[220px] lg:w-[270px] aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer will-change-transform transition-[box-shadow,filter] duration-500 ${
                  on
                    ? 'ring-[3px] ring-[#D9B877] shadow-[0_22px_50px_-14px_rgba(184,149,90,0.75)]'
                    : 'ring-1 ring-white/60 shadow-[0_16px_36px_-16px_rgba(20,24,22,0.55)] grayscale-[45%] brightness-90'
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
                onClick={() => choose(key)}
                data-track={`constructive_tab_${key}`}
                className={`flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 rounded-2xl sm:rounded-full px-2 sm:px-4 py-2.5 sm:py-3 text-[11px] sm:text-sm text-center leading-tight cursor-pointer transition-all ${
                  isActive
                    ? 'btn-cta'
                    : 'bg-white text-[#303431] font-semibold border-2 border-[#C9A96E]/45 hover:border-[#B8955A] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-10px_rgba(184,149,90,0.6)]'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? '' : 'text-[#8A6D3B]'}`} />
                <span>{content[key].label}</span>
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
