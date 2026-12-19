import { Gift } from 'lucide-react'
import type { Translations } from '../i18n/translations'

interface OfferBannerProps {
  t: Translations
  /** smaller, for the short form on /landing */
  compact?: boolean
  className?: string
}

/** the gift: 10 mln ₸ off as pre-finish; the same texts in the main form, on /landing and in the popup */
export function OfferBanner({ t, compact, className = '' }: OfferBannerProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-[#1B332A] text-[#F6F4EF] flex items-center ${
        compact ? 'px-3.5 py-3 gap-3' : 'px-4 py-3.5 sm:px-5 sm:py-4 gap-3.5'
      } ${className}`}
    >
      <span className={`grid place-items-center shrink-0 rounded-full bg-[#C9A96E] text-[#141816] shadow-[0_0_18px_rgba(201,169,110,0.6)] ${compact ? 'w-10 h-10' : 'w-11 h-11'}`}>
        <Gift className="w-5 h-5" />
      </span>
      <div className="min-w-0">
        <div className={`font-display font-bold text-[#F2D9A2] leading-tight whitespace-nowrap ${compact ? 'text-[clamp(17px,5.2vw,21px)]' : 'text-xl sm:text-2xl'}`}>
          {t.location.offerTitle}
        </div>
        <div className={`font-semibold text-[#F6F4EF]/90 leading-snug ${compact ? 'text-[clamp(10.5px,3.05vw,12px)]' : 'text-xs sm:text-sm'}`}>{t.location.offerGift}</div>
      </div>
    </div>
  )
}
