import { CalendarCheck, Phone } from 'lucide-react'
import type { Translations } from '../i18n/translations'
import {
  SALES_PHONE_DISPLAY,
  SALES_PHONE_RAW,
  buildWhatsAppUrl,
  type Lang,
} from '../utils/whatsapp'
import { WhatsAppIcon } from './WhatsAppIcon'

interface StickyActionBarProps {
  lang: Lang
  t: Translations
  onRequestClick: (context: string) => void
}

export function StickyActionBar({ lang, t, onRequestClick }: StickyActionBarProps) {
  return (
    <div
      role="region"
      aria-label="Quick contact bar"
      className="fixed bottom-0 inset-x-0 z-40 border-t border-[#C9A96E]/25 bg-[#141816]/95 backdrop-blur-md shadow-[0_-10px_30px_rgba(0,0,0,0.28)] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-4">
        {/* Desktop status / offer hint */}
        <div className="hidden md:flex items-center gap-3 min-w-0">
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#6BD08B] opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#46B86C]" />
          </span>
          <div className="min-w-0 leading-tight">
            <div className="text-xs lg:text-sm font-semibold text-[#F6F4EF] truncate">
              {t.stickyBar.status}
            </div>
            <div className="text-[11px] text-[#C9A96E]/90 truncate mt-0.5">
              {t.stickyBar.substatus}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="w-full md:w-auto flex items-center justify-end gap-2 sm:gap-2.5">
          {/* Call */}
          <a
            href={`tel:${SALES_PHONE_RAW}`}
            data-track="sticky_bar_phone_click"
            className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 rounded-full border border-white/20 hover:border-[#C9A96E]/60 hover:bg-white/8 text-[#F6F4EF] text-xs sm:text-sm font-medium px-3.5 sm:px-5 py-2.5 transition-colors whitespace-nowrap"
          >
            <Phone className="w-4 h-4 text-[#C9A96E] shrink-0" />
            <span className="md:hidden">{t.stickyBar.call}</span>
            <span className="hidden md:inline">{SALES_PHONE_DISPLAY}</span>
          </a>

          {/* WhatsApp (with mandatory "Apple Village" auto-tag phrase) */}
          <a
            href={buildWhatsAppUrl(undefined, lang)}
            target="_blank"
            rel="noopener noreferrer"
            data-track="whatsapp_sticky_bar"
            aria-label={t.stickyBar.whatsappAria}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1B332A] hover:bg-[#26473B] border border-[#C9A96E]/35 text-[#F6F4EF] text-xs sm:text-sm font-medium px-3.5 sm:px-4 py-2.5 transition-colors whitespace-nowrap shrink-0"
          >
            <WhatsAppIcon className="w-[18px] h-[18px] text-[#25D366] shrink-0" />
            <span className="hidden sm:inline">{t.stickyBar.whatsapp}</span>
          </a>

          {/* Leave Request */}
          <button
            type="button"
            onClick={() => onRequestClick('sticky_bar_request')}
            data-track="sticky_bar_request"
            className="flex-[1.35] md:flex-none inline-flex items-center justify-center gap-2 rounded-full bg-[#C9A96E] hover:bg-[#D8BB84] text-[#141816] text-xs sm:text-sm font-semibold px-4 sm:px-6 py-2.5 transition-colors cursor-pointer whitespace-nowrap shadow-md shadow-black/20"
          >
            <CalendarCheck className="w-4 h-4 shrink-0" />
            <span>{t.stickyBar.request}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
