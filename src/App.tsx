import { lazy, Suspense, useState } from 'react'
import { translations } from './i18n/translations'
import { useLang } from './utils/lang'
import { Header } from './components/Header'
import { HeroSection } from './components/HeroSection'
import { InfrastructureSection } from './components/InfrastructureSection'
import { ConstructiveSection } from './components/ConstructiveSection'
import { FloorplansSection } from './components/FloorplansSection'
import { CalculatorSection } from './components/CalculatorSection'
import { LocationAndFormSection } from './components/LocationAndFormSection'
import { Footer } from './components/Footer'
import { StickyActionBar } from './components/StickyActionBar'
import { LeadPopup } from './components/LeadPopup'
import { useScrollReveal } from './hooks/useScrollReveal'

// the short ad page /landing is its own chunk, so the main site does not load it
const LandingPage = lazy(() => import('./components/LandingPage').then((m) => ({ default: m.LandingPage })))

// the personal data policy /privacy, also its own chunk
const PrivacyPage = lazy(() => import('./components/PrivacyPage').then((m) => ({ default: m.PrivacyPage })))

const isLandingPath = () => /^\/landing\/?$/.test(window.location.pathname)
const isPrivacyPath = () => /^\/privacy\/?$/.test(window.location.pathname)

export default function App() {
  if (isLandingPath()) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-[#141816]" />}>
        <LandingPage />
      </Suspense>
    )
  }
  if (isPrivacyPath()) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-[#F6F4EF]" />}>
        <PrivacyPage />
      </Suspense>
    )
  }
  return <MainSite />
}

function MainSite() {
  const [lang, setLang] = useLang()
  // a button asked for the form: n changes on every click; text, when not empty, goes into the comment field
  const [prefill, setPrefill] = useState<{ text: string; n: number } | null>(null)
  const [buttonContext, setButtonContext] = useState<string>('viewing_form_direct')

  const t = translations[lang]
  useScrollReveal()

  /*
    The lead form is the only way to get in touch on the site: every "contact us" button scrolls to it,
    puts the cursor in the name field and, when given, a comment (layout, calculation) into the comment field.
  */
  const scrollToViewingForm = (context: string, comment?: string) => {
    setButtonContext(context)
    // every click opens the form again (even after a sent request); the comment is put in only when given
    setPrefill((p) => ({ text: comment ?? '', n: (p?.n ?? 0) + 1 }))
    // the name field goes to the middle of the screen (the gift and the form title stay visible above it);
    // after a sent request the form shows "thank you" and has no field, then the block itself is shown
    const field = document.getElementById('av-name')
    if (field) field.scrollIntoView({ behavior: 'smooth', block: 'center' })
    else document.getElementById('viewing')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    // focus once the scroll has finished, so a phone keyboard does not open halfway down the page
    let done = false
    const focusName = () => {
      if (done) return
      done = true
      window.removeEventListener('scrollend', focusName)
      const name = document.getElementById('av-name')
      if (!name) return
      // images loading on the way can push the form down: put it back in the middle
      const r = name.getBoundingClientRect()
      if (r.top < 80 || r.bottom > window.innerHeight * 0.75) name.scrollIntoView({ block: 'center' })
      name.focus({ preventScroll: true })
    }
    window.addEventListener('scrollend', focusName)
    window.setTimeout(focusName, 2000)
  }

  const handleRequestCalcSchedule = (summary: string, context = 'calculator_request_schedule') => {
    scrollToViewingForm(context, summary)
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F4EF] text-[#171A18]">
      <Header
        lang={lang}
        onLangChange={setLang}
        t={t}
        onBookViewingClick={scrollToViewingForm}
      />

      <main className="flex-1">
        <HeroSection t={t} onBookViewingClick={scrollToViewingForm} />
        <InfrastructureSection t={t} onBookViewingClick={scrollToViewingForm} />
        <FloorplansSection lang={lang} t={t} onBookViewingClick={scrollToViewingForm} />
        <ConstructiveSection lang={lang} t={t} />
        <CalculatorSection
          lang={lang}
          t={t}
          onRequestSchedule={handleRequestCalcSchedule}
        />
        <LocationAndFormSection
          lang={lang}
          t={t}
          prefill={prefill}
          buttonContext={buttonContext}
        />
      </main>

      <Footer t={t} />
      <StickyActionBar t={t} onRequestClick={scrollToViewingForm} />
      <LeadPopup lang={lang} t={t} />
    </div>
  )
}
