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
  const [prefilledComment, setPrefilledComment] = useState<string>('')
  const [buttonContext, setButtonContext] = useState<string>('viewing_form_direct')

  const t = translations[lang]
  useScrollReveal()

  const scrollToViewingForm = (context: string) => {
    setButtonContext(context)
    const el = document.getElementById('viewing')
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleRequestCalcSchedule = (summary: string) => {
    setPrefilledComment(summary)
    scrollToViewingForm('calculator_request_schedule')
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
          prefilledComment={prefilledComment}
          buttonContext={buttonContext}
        />
      </main>

      <Footer lang={lang} t={t} />
      <StickyActionBar lang={lang} t={t} onRequestClick={scrollToViewingForm} />
      <LeadPopup lang={lang} t={t} />
    </div>
  )
}
