import type React from 'react'
import { useState } from 'react'
import {
  BatteryCharging,
  Calendar,
  Check,
  ChevronDown,
  Droplets,
  Flame,
  KeyRound,
  Landmark,
  Play,
  Wifi,
} from 'lucide-react'
import type { Translations } from '../i18n/translations'
import { trackEvent } from '../utils/tracking'
import poolAerialImg from '../assets/photos/pool-aerial.webp'
import banyaSaunaImg from '../assets/photos/banya-sauna.webp'
import parkAlleyImg from '../assets/photos/park-alley.webp'
import playgroundImg from '../assets/photos/playground.webp'
import entranceSignImg from '../assets/photos/entrance-sign.webp'
import waterImg from '../assets/utilities/water.webp'
import gasBoilerImg from '../assets/utilities/gas-boiler.webp'
import evChargerImg from '../assets/utilities/ev-charger.webp'
import routerImg from '../assets/utilities/router.webp'
import houseKeysImg from '../assets/utilities/house-keys.webp'

interface InfrastructureSectionProps {
  t: Translations
  onBookViewingClick: (context: string) => void
}

const IMAGE_MAP = {
  pool: poolAerialImg,
  banya: banyaSaunaImg,
  alley: parkAlleyImg,
  playground: playgroundImg,
  security: entranceSignImg,
} as const

const UTILITY_ICONS = [Droplets, Flame, BatteryCharging, Wifi, Landmark] as const
// cut-out objects on transparent backgrounds, same order as t.infra.utilities
const UTILITY_PHOTOS = [waterImg, gasBoilerImg, evChargerImg, routerImg, houseKeysImg] as const
const YOUTUBE_SHORT_ID = 'uDSuVZ2VXbY'

const scrollToVideo = () => {
  const el = document.getElementById('video-tour-player')
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'center' })
  el.classList.remove('video-flash')
  void el.offsetWidth
  el.classList.add('video-flash')
}

/*
  Video tour: a poster with a Play button; the YouTube iframe is created only after the click.
  A live iframe from page load showed through the lead popup on Android Chrome (it is its own compositor layer),
  and it also cost YouTube's player scripts for visitors who never press Play.
*/
function VideoTourPlayer({ title }: { title: string }) {
  const [playing, setPlaying] = useState(false)
  const start = () => {
    setPlaying(true)
    trackEvent('video_tour_play', { video_id: YOUTUBE_SHORT_ID })
  }
  return (
    <div id="video-tour-player" className="relative w-full max-w-[300px] sm:max-w-[320px] aspect-[9/16] scroll-mt-24 rounded-2xl overflow-hidden bg-[#141816] border border-[#171A18]/15 shadow-2xl shadow-black/15">
      {playing ? (
        <iframe
          src={`https://www.youtube.com/embed/${YOUTUBE_SHORT_ID}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 w-full h-full border-0"
        />
      ) : (
        <button type="button" onClick={start} aria-label={title} className="group absolute inset-0 w-full h-full cursor-pointer">
          <img
            src={`https://i.ytimg.com/vi/${YOUTUBE_SHORT_ID}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-black/20" />
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 grid place-items-center w-[72px] h-[72px] rounded-full bg-white/90 text-[#141816] shadow-[0_10px_30px_rgba(0,0,0,0.45)] transition-transform group-hover:scale-105 group-active:scale-95">
            <Play className="w-8 h-8 ml-1 fill-current" />
          </span>
        </button>
      )}
    </div>
  )
}

export function InfrastructureSection({ t, onBookViewingClick }: InfrastructureSectionProps) {
  return (
    <section id="infrastructure" className="py-16 sm:py-24 bg-[#F6F4EF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs tracking-[0.2em] uppercase text-[#8A6D3B] font-semibold">
              {t.infra.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] text-[#171A18]">
              {t.infra.title}
            </h2>
            <p className="text-sm sm:text-base text-[#525753] leading-relaxed">
              {t.infra.subtitle}
            </p>
          </div>
          <div className="inline-flex items-center gap-2 self-start lg:self-end rounded-full border border-[#1B332A]/20 bg-[#1B332A]/5 px-4 py-2 text-xs font-medium text-[#1B332A]">
            <KeyRound className="w-3.5 h-3.5 text-[#8A6D3B]" />
            <span>{t.infra.accessBadge}</span>
          </div>
        </div>

        {/* Photo-driven Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4 sm:gap-5">
          {t.infra.cards.map((card, idx) => {
            const isLarge = idx < 2
            return (
              <article
                key={card.id}
                data-reveal
                className={`group relative rounded-2xl overflow-hidden bg-[#141816] border border-[#171A18]/10 ${
                  isLarge
                    ? 'md:col-span-3 min-h-[340px] sm:min-h-[390px]'
                    : 'md:col-span-2 min-h-[300px] sm:min-h-[340px]'
                }`}
              >
                <img
                  src={IMAGE_MAP[card.imageKey]}
                  alt={card.title}
                  loading="lazy"
                  className="reveal-img absolute inset-0 w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111513]/95 via-[#111513]/45 to-transparent" />

                <div className="relative z-10 h-full flex flex-col justify-between p-5 sm:p-6">
                  <div>
                    <span className="inline-flex items-center rounded-full bg-[#141816]/75 backdrop-blur-sm border border-[#C9A96E]/40 px-3 py-1 text-xs font-medium text-[#E6D1A7]">
                      {card.metric}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-display text-xl sm:text-2xl text-[#F6F4EF] leading-snug">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#E4DFD5]/80 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        {/* Video Tour Block (YouTube Shorts 9:16) placed before Central Communications */}
        <div className="mt-12 sm:mt-16 rounded-3xl bg-white border border-[#171A18]/10 p-6 sm:p-8 lg:p-12 shadow-sm">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <button
                type="button"
                onClick={scrollToVideo}
                data-track="video_tour_scroll_to_video"
                className="btn-cta inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs tracking-[0.12em] uppercase cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>{t.infra.videoEyebrow}</span>
                <ChevronDown className="w-4 h-4 lg:-rotate-90" />
              </button>

              <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl text-[#171A18] leading-tight">
                {t.infra.videoTitle}
              </h3>

              <p className="text-sm sm:text-base text-[#525753] leading-relaxed max-w-xl">
                {t.infra.videoSubtitle}
              </p>

              <ul className="space-y-2.5 pt-1">
                {t.infra.videoHighlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-[#2A2E2B]">
                    <span className="mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1B332A]/10 text-[#1B332A] shrink-0">
                      <Check className="w-3 h-3" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onBookViewingClick('video_tour_book_viewing')}
                  data-track="video_tour_book_viewing"
                  className="btn-cta inline-flex items-center justify-center gap-2 rounded-full text-sm px-6 py-3.5 cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>{t.infra.videoCtaViewing}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <VideoTourPlayer title={t.infra.videoTitle} />
            </div>
          </div>
        </div>

        {/* Central Communications Block */}
        <div className="mt-12 sm:mt-16 rounded-3xl bg-[#1B332A] text-[#F6F4EF] p-6 sm:p-10 lg:p-12 border border-[#2A4D3E]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-8 border-b border-white/12">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs tracking-[0.2em] uppercase text-[#D5B883] font-semibold">
                {t.infra.utilitiesEyebrow}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl text-[#F6F4EF]">
                {t.infra.utilitiesTitle}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#DCE3DF]/80 max-w-md leading-relaxed">
              {t.infra.utilitiesSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-5 pt-8">
            {t.infra.utilities.map((item, idx) => {
              const Icon = UTILITY_ICONS[idx % UTILITY_ICONS.length]
              const big = idx < 2
              return (
                <article
                  key={item.title}
                  data-reveal
                  style={{ '--from': idx % 2 ? '1' : '-1' } as React.CSSProperties}
                  className={`group relative overflow-hidden rounded-2xl border border-white/12 bg-[radial-gradient(120%_90%_at_50%_30%,#2A5243_0%,#173328_55%,#0E2019_100%)] ${
                    big ? 'lg:col-span-3' : 'lg:col-span-2'
                  } ${idx === 4 ? 'sm:col-span-2 lg:col-span-2' : ''}`}
                >
                  <div className="relative z-10 h-full flex flex-col p-5 sm:p-6">
                    <span className="self-start inline-flex items-center gap-2 rounded-full bg-[#0B1410]/75 backdrop-blur-md border border-[#C9A96E]/45 px-3 py-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#F2D9A2]">
                      <Icon className="w-4 h-4" />
                      {item.kicker}
                    </span>
                    {/* the object floats in on a soft spotlight */}
                    <div className={`relative my-3 sm:my-4 ${big ? 'h-44 sm:h-56' : 'h-40 sm:h-48'}`}>
                      <div className="absolute inset-x-[12%] inset-y-[6%] rounded-full bg-[radial-gradient(closest-side,rgba(242,217,162,0.34),rgba(242,217,162,0)_100%)]" />
                      <div className="reveal-float absolute inset-0">
                        <img
                          src={UTILITY_PHOTOS[idx]}
                          alt={item.title}
                          loading="lazy"
                          decoding="async"
                          draggable={false}
                          className="float-bob h-full w-full object-contain drop-shadow-[0_18px_26px_rgba(0,0,0,0.5)]"
                        />
                      </div>
                    </div>
                    <div className="mt-auto space-y-2">
                      <h4 className={`font-extrabold leading-[1.05] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)] ${big ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-[28px]'}`}>
                        {item.title}
                      </h4>
                      <p className="text-sm sm:text-[15px] font-medium text-[#EDF2EE]/92 leading-snug max-w-md">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
