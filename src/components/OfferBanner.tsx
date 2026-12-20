import { Gift } from 'lucide-react'
import type { Translations } from '../i18n/translations'

interface OfferBannerProps {
  t: Translations
  className?: string
}

/** the gift: 10 mln ₸ off as pre-finish; the same texts in the main form and in the popup */
export function OfferBanner({ t, className = '' }: OfferBannerProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-[#1B332A] text-[#F6F4EF] flex items-center px-4 py-3.5 sm:px-5 sm:py-4 gap-3.5 ${className}`}
    >
      <span className="grid place-items-center shrink-0 rounded-full bg-[#C9A96E] text-[#141816] shadow-[0_0_18px_rgba(201,169,110,0.6)] w-11 h-11">
        <Gift className="w-5 h-5" />
      </span>
      <div className="min-w-0">
        <div className="font-display font-bold text-[#F2D9A2] leading-tight whitespace-nowrap text-xl sm:text-2xl">
          {t.location.offerTitle}
        </div>
        <div className="font-semibold text-[#F6F4EF]/90 leading-snug text-xs sm:text-sm">{t.location.offerGift}</div>
      </div>
    </div>
  )
}
