import { FileDown, MapPin } from 'lucide-react'
import type { Translations } from '../i18n/translations'
import { BOOKLET_FILENAME, BOOKLET_URL } from '../utils/site'
import logoWhiteHorizontal from '../assets/logos/av-logo-horizontal-white.svg'
import { PRIVACY_PATH } from '../utils/lang'

interface FooterProps {
  t: Translations
}

export function Footer({ t }: FooterProps) {
  return (
    <footer className="bg-[#111513] text-[#E4DFD5] border-t border-white/10 pt-12 pb-28 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          <div className="md:col-span-6 space-y-3.5">
            <div className="flex items-center gap-3.5">
              <img
                src={logoWhiteHorizontal}
                alt="Apple Village"
                className="h-10 sm:h-11 w-auto object-contain"
              />
              <span className="pl-3.5 border-l border-white/15 text-[10px] tracking-[0.22em] uppercase text-[#C9A96E]">
                QZNA Development
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#A8A69F] max-w-md leading-relaxed">
              {t.footer.tagline}
            </p>
          </div>

          <div className="md:col-span-6 flex flex-col sm:flex-row sm:items-start md:justify-end gap-6 sm:gap-10">
            {/* no phone or messenger here: the lead form is the site's only way to get in touch */}
            <div className="space-y-2.5 max-w-xs">
              <div className="text-[11px] uppercase tracking-[0.18em] text-[#C9A96E]">
                {t.location.addressLabel}
              </div>
              <div className="flex items-start gap-2 text-xs sm:text-sm text-[#E4DFD5] leading-relaxed">
                <MapPin className="w-4 h-4 text-[#C9A96E] shrink-0 mt-0.5" />
                <span>{t.location.addressValue}</span>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="text-[11px] uppercase tracking-[0.18em] text-[#C9A96E]">PDF</div>
              <a
                href={BOOKLET_URL}
                download={BOOKLET_FILENAME}
                target="_blank"
                rel="noopener noreferrer"
                data-track="pdf_download_footer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 hover:border-[#C9A96E]/60 px-4 py-2 text-xs font-medium text-[#F6F4EF] transition-colors"
              >
                <FileDown className="w-3.5 h-3.5 text-[#D5B883]" />
                <span>{t.footer.downloadPdf}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[11px] text-[#7D7C76]">
          <div>
            © {new Date().getFullYear()} {t.footer.rights} · home.applevillage.kz
          </div>
          <div className="space-y-1.5 sm:text-right">
            <div>{t.footer.disclaimer}</div>
            <a href={PRIVACY_PATH} target="_blank" rel="noopener" data-track="footer_privacy_link" className="underline underline-offset-2 hover:text-[#E4DFD5]">
              {t.footer.privacyLink}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
