import { CalendarCheck } from 'lucide-react'
import type { Translations } from '../i18n/translations'

interface StickyActionBarProps {
  t: Translations
  onRequestClick: (context: string) => void
}

/** bottom bar: one button, it scrolls to the lead form #viewing and puts the cursor in the name field */
export function StickyActionBar({ t, onRequestClick }: StickyActionBarProps) {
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
          {/* Leave Request */}
          <button
            type="button"
            onClick={() => onRequestClick('sticky_bar_form')}
            data-track="sticky_bar_request"
            className="btn-cta flex-1 md:flex-none inline-flex items-center justify-center gap-2 rounded-full text-xs sm:text-sm px-4 sm:px-6 py-2.5 cursor-pointer whitespace-nowrap"
          >
            <CalendarCheck className="w-4 h-4 shrink-0" />
            <span>{t.stickyBar.request}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
