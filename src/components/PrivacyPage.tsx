import { useEffect } from 'react'
import { ArrowLeft } from 'lucide-react'
import { translations } from '../i18n/translations'
import { PRIVACY, type PrivacySection } from '../data/privacyPolicy'
import { useLang } from '../utils/lang'
import logoWhiteHorizontal from '../assets/logos/av-logo-horizontal-white.svg'

/*
  /privacy — the personal data policy. The text is approved by a lawyer and lives in
  src/data/privacyPolicy.ts: it is shown word for word, nothing here rewrites it.
  The page is indexed (no robots meta). Language: the same RU/KZ choice as the rest of the site.
*/
const PAGE_TITLE = 'Политика обработки персональных данных | Apple Village'

/** paragraphs and lists in the order they appear in the section (section 2: the list, then the note) */
function SectionBody({ section }: { section: PrivacySection }) {
  return (
    <>
      {Object.keys(section).map((key) => {
        if (key === 'p' && section.p) {
          return section.p.map((text, i) => (
            <p key={`p${i}`} className="mt-3 text-[15px] sm:text-base leading-relaxed text-[#2E322F]">
              {text}
            </p>
          ))
        }
        if (key === 'ul' && section.ul) {
          return (
            <ul key="ul" className="mt-3 space-y-1.5 pl-5 list-disc marker:text-[#C9A96E] text-[15px] sm:text-base leading-relaxed text-[#2E322F]">
              {section.ul.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          )
        }
        return null
      })}
    </>
  )
}

export function PrivacyPage() {
  const [lang, setLang] = useLang()
  const t = translations[lang]
  const doc = PRIVACY[lang]

  useEffect(() => {
    const prev = document.title
    document.title = PAGE_TITLE
    return () => { document.title = prev }
  }, [])

  return (
    <div className="min-h-screen bg-[#F6F4EF] text-[#171A18]">
      <header className="bg-[#141816] text-[#F6F4EF]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <a href="/" aria-label="Apple Village" data-track="privacy_logo_home">
            <img src={logoWhiteHorizontal} alt="Apple Village" className="h-7 w-auto" />
          </a>
          <div className="inline-flex items-center rounded-full border border-white/15 bg-white/5 p-0.5 text-[11px] font-medium" role="group" aria-label="Language switcher">
            {(['ru', 'kz'] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                data-track={`privacy_lang_${l}`}
                className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                  lang === l ? 'bg-[#C9A96E] text-[#141816] font-semibold' : 'text-[#E8E4DC]/75 hover:text-white'
                }`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <a
          href="/"
          data-track="privacy_back_home"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B332A] hover:text-[#C9A96E]"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.privacy.backHome}
        </a>

        <h1 className="mt-5 font-display text-[28px] sm:text-4xl font-medium leading-tight tracking-tight">{doc.title}</h1>

        <div className="mt-6 space-y-7">
          {doc.sections.map((section) => (
            <section key={section.h}>
              <h2 className="font-display text-xl sm:text-2xl font-medium leading-snug text-[#1B332A]">{section.h}</h2>
              <SectionBody section={section} />
            </section>
          ))}
        </div>

        <p className="mt-10 pt-5 border-t border-[#171A18]/10 text-sm text-[#6E726E]">{doc.updated}</p>
      </main>
    </div>
  )
}
