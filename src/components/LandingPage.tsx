import { useEffect, useRef, useState, type FormEvent } from 'react'
import { CheckCircle2, Flame, Home, MapPin, Percent, RotateCcw, Send, ShieldCheck, Waves } from 'lucide-react'
import { translations } from '../i18n/translations'
import { PRIVACY_PATH, useLang } from '../utils/lang'
import { sendLead } from '../utils/lead'
import { isValidNational } from '../utils/phone'
import { trackEvent, trackPixel } from '../utils/tracking'
import { PhoneInput } from './PhoneInput'
import { ConsentCheckbox } from './ConsentCheckbox'
import logoWhiteHorizontal from '../assets/logos/av-logo-horizontal-white.svg'
import heroImg from '../assets/photos/village-aerial.webp'
import poolImg from '../assets/photos/pool-mountains.webp'
import banyaImg from '../assets/photos/banya-sauna.webp'
import alleyImg from '../assets/photos/park-alley.webp'
import playgroundImg from '../assets/photos/playground.webp'
import terraceImg from '../assets/photos/terrace-view.webp'
import facadeImg from '../assets/photos/cottage-facade.webp'
import { Words } from './PriceLine'
import { OfferBanner } from './OfferBanner'
import { HousePedestal } from './HousePedestal'

/*
  Short ad page at /landing (mobile first).
  The form is the only way to get in touch: no phone number, no tel:/wa.me links, no WhatsApp.
  Events:
  - Metrika / dataLayer (trackEvent): form_in_view, scroll_25/50/75/100 (once per visit),
    form_submit_success / form_submit_error / form_validation_error with form: 'landing';
  - Meta Pixel: PageView (initAnalytics), ViewContent when the form is first seen, Lead once on a sent request.
*/

const PHOTOS = [poolImg, banyaImg, alleyImg, playgroundImg, terraceImg, facadeImg]
const BENEFIT_ICONS = { location: MapPin, home: Home, pool: Waves, banya: Flame, shield: ShieldCheck, percent: Percent }
const SCROLL_MARKS = [25, 50, 75, 100] as const

/** once per visit (session), so a reload does not count the same goal again */
function oncePerVisit(key: string): boolean {
  try {
    if (sessionStorage.getItem(key) === '1') return false
    sessionStorage.setItem(key, '1')
  } catch { /* private mode: count once per page view */ }
  return true
}

export function LandingPage() {
  const [lang, setLang] = useLang()
  const t = translations[lang]
  const L = t.landing

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  // ticked by default; if the visitor unticks it, the form is blocked with an error under the box
  const [consent, setConsent] = useState(true)
  const [nameBad, setNameBad] = useState(false)
  const [phoneBad, setPhoneBad] = useState(false)
  const [consentBad, setConsentBad] = useState(false)
  const [website, setWebsite] = useState('') // honeypot
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  // the fixed bottom button only leads to the form: while the form is on the screen it would cover the fields
  const [formOnScreen, setFormOnScreen] = useState(true)
  const sending = useRef(false)
  const leadSent = useRef(false)
  const formRef = useRef<HTMLDivElement>(null)

  // keep the ad page out of search results
  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex, nofollow'
    document.head.appendChild(meta)
    return () => meta.remove()
  }, [])

  // the form came into view for the first time: ViewContent (pixel) + form_in_view (Metrika)
  useEffect(() => {
    const el = formRef.current
    if (!el) return
    let done = false
    const io = new IntersectionObserver((entries) => {
      if (done || !entries.some((e) => e.isIntersecting)) return
      done = true
      io.disconnect()
      trackPixel('ViewContent', { content_name: 'landing_form' })
      if (oncePerVisit('avLandingFormInView')) trackEvent('form_in_view', { form: 'landing' })
    }, { threshold: 0.5 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const el = formRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setFormOnScreen(e.intersectionRatio >= 0.3), { threshold: [0, 0.3] })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // scroll depth goals, each once per visit
  useEffect(() => {
    const reached = new Set<number>()
    const onScroll = () => {
      const doc = document.documentElement
      const scrollable = doc.scrollHeight - window.innerHeight
      const pct = scrollable <= 0 ? 100 : (window.scrollY / scrollable) * 100
      for (const mark of SCROLL_MARKS) {
        if (pct + 0.5 >= mark && !reached.has(mark)) {
          reached.add(mark)
          if (oncePerVisit(`avLandingScroll${mark}`)) trackEvent(`scroll_${mark}`, { page: 'landing' })
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const submit = async (e?: FormEvent) => {
    e?.preventDefault()
    if (sending.current || leadSent.current) return
    const badName = !name.trim()
    const badPhone = !isValidNational(phone)
    setNameBad(badName)
    setPhoneBad(badPhone)
    setConsentBad(!consent)
    if (badName || badPhone || !consent) {
      trackEvent('form_validation_error', { form: 'landing' })
      return
    }
    sending.current = true
    setStatus('submitting')
    const ok = await sendLead({ name, phoneDigits: phone, buttonContext: 'landing_form', lang, website })
    sending.current = false
    if (ok) {
      leadSent.current = true
      // trackEvent sends fbq('track', 'Lead') on form_submit_success — exactly once, guarded by leadSent
      trackEvent('form_submit_success', { form: 'landing', button_context: 'landing_form' })
      setConsent(true)
      setStatus('success')
    } else {
      trackEvent('form_submit_error', { form: 'landing', button_context: 'landing_form' })
      setStatus('error')
    }
  }

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    window.setTimeout(() => document.getElementById('lp-name')?.focus({ preventScroll: true }), 500)
  }

  const inputCls = (bad: boolean) =>
    `w-full rounded-xl border bg-[#FBF9F5] px-3.5 py-3 text-base text-[#171A18] placeholder:text-[#989A96] focus:outline-none focus:ring-2 focus:border-[#1B332A] focus:ring-[#1B332A]/15 ${
      bad ? 'border-[#C76C54] ring-2 ring-[#C76C54]/20' : 'border-[#171A18]/15'
    }`

  return (
    <div className="min-h-screen bg-[#F6F4EF] text-[#171A18] pb-24">
      {/* first screen: photo, title, the 3D house, the form */}
      <section className="relative bg-[#141816] text-[#F6F4EF] overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImg} alt="" fetchPriority="high" className="w-full h-full object-cover opacity-45" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#141816]/80 via-[#141816]/70 to-[#141816]" />
        </div>

        <div className="relative max-w-xl mx-auto px-4 pt-3 pb-6">
          <div className="flex items-center justify-between h-11">
            <img src={logoWhiteHorizontal} alt="Apple Village" className="h-7 w-auto" />
            <div className="inline-flex items-center rounded-full border border-white/15 bg-white/5 p-0.5 text-[11px] font-medium" role="group" aria-label="Language switcher">
              {(['ru', 'kz'] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLang(l)}
                  data-track={`landing_lang_${l}`}
                  className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                    lang === l ? 'bg-[#C9A96E] text-[#141816] font-semibold' : 'text-[#E8E4DC]/75 hover:text-white'
                  }`}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <h1 className="mt-4 font-display text-[28px] sm:text-4xl font-medium leading-[1.1] tracking-tight">
            {t.hero.title} <span className="text-[#D5B883] italic font-normal">{t.hero.titleAccent}</span>
          </h1>
          <p className="mt-2 text-[14px] sm:text-base leading-snug text-[#E4DFD5]/85">{t.hero.subtitle}</p>

          {/* the house stands on the form card: its lower edge goes a little behind the card */}
          <HousePedestal alt={L.houseAlt} className="-mx-4 mt-1 -mb-1.5 sm:mx-0" />

          {/* the only form on the page */}
          <div ref={formRef} id="landing-form" className="relative rounded-2xl bg-white text-[#171A18] p-4 sm:p-5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)] scroll-mt-4">
            {status === 'success' ? (
              <div role="status" className="flex items-center gap-2.5 py-6 justify-center text-center font-semibold text-[#1B332A] text-lg">
                <CheckCircle2 className="w-6 h-6 shrink-0" />
                {L.success}
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="space-y-3">
                <div>
                  <div className="font-display text-lg font-semibold leading-tight">{L.formTitle}</div>
                  <p className="mt-0.5 leading-snug">
                    <span className="block text-[15px] font-bold text-[#1B332A]"><Words text={t.price.from} /></span>
                    <span className="sr-only">, </span>
                    <span className="block text-[13px] text-[#4A4F4B] first-letter:uppercase"><Words text={t.price.installment} /></span>
                  </p>
                </div>
                <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden opacity-0 pointer-events-none">
                  <label htmlFor="lp-website">Website</label>
                  <input id="lp-website" type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
                </div>
                <div>
                  <label htmlFor="lp-name" className="sr-only">{t.location.nameLabel}</label>
                  <input
                    id="lp-name"
                    type="text"
                    autoComplete="given-name"
                    value={name}
                    onChange={(e) => { setName(e.target.value); if (nameBad) setNameBad(false) }}
                    placeholder={t.location.nameLabel}
                    aria-invalid={nameBad || undefined}
                    className={inputCls(nameBad)}
                  />
                </div>
                <div>
                  <label htmlFor="lp-phone" className="sr-only">{L.phoneLabel}</label>
                  <PhoneInput
                    id="lp-phone"
                    value={phone}
                    onChange={(d) => { setPhone(d); if (phoneBad && isValidNational(d)) setPhoneBad(false) }}
                    invalid={phoneBad}
                  />
                  {phoneBad && <p className="mt-1.5 text-[11px] leading-snug text-[#B5462C] font-semibold">{t.location.phoneInvalid}</p>}
                </div>
                <ConsentCheckbox
                  id="lp-consent"
                  checked={consent}
                  onChange={(c) => { setConsent(c); if (c) setConsentBad(false) }}
                  invalid={consentBad}
                  label={t.location.consentLabel}
                  linkText={t.location.consentLink}
                  error={t.location.consentRequired}
                />
                {status === 'error' && (
                  <div role="alert" className="rounded-xl bg-[#FDF2EE] border border-[#C76C54]/30 p-3 text-[13px] text-[#7D3624] flex items-center justify-between gap-3">
                    <span>{L.error}</span>
                    <button type="button" onClick={() => submit()} className="inline-flex items-center gap-1.5 font-semibold text-[#1B332A] underline underline-offset-4 cursor-pointer shrink-0">
                      <RotateCcw className="w-3.5 h-3.5" />
                      {L.retry}
                    </button>
                  </div>
                )}
                <OfferBanner t={t} compact />
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  data-track="landing_form_submit"
                  className="btn-cta w-full inline-flex items-center justify-center gap-2 rounded-full text-base font-bold py-3.5 px-6 cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  {status === 'submitting' ? L.submitting : L.cta}
                </button>
              </form>
            )}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            {t.hero.passport.map((p) => (
              <div key={p.value} className="rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                <div className="text-[15px] font-semibold text-[#F2D9A2] leading-tight">{p.value}</div>
                <div className="text-[11px] text-[#E4DFD5]/70 leading-snug">{p.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* benefits */}
      <section className="max-w-xl mx-auto px-4 pt-8">
        <h2 className="font-display text-2xl font-medium">{L.benefitsTitle}</h2>
        <ul className="mt-4 grid gap-2.5">
          {L.benefits.map((b) => {
            const Icon = BENEFIT_ICONS[b.icon]
            return (
              <li key={b.icon} className="flex items-center gap-3 rounded-2xl bg-white border border-[#171A18]/8 p-3.5">
                <span className="grid place-items-center w-10 h-10 rounded-xl bg-[#1B332A] text-[#E6D1A7] shrink-0">
                  <Icon className="w-5 h-5" />
                </span>
                <span>
                  <span className="block font-semibold leading-tight">{b.value}</span>
                  <span className="block text-[13px] text-[#4A4F4B] leading-snug">{b.label}</span>
                </span>
              </li>
            )
          })}
        </ul>
      </section>

      {/* photo strip */}
      <section className="pt-8">
        <h2 className="max-w-xl mx-auto px-4 font-display text-2xl font-medium">{L.photosTitle}</h2>
        <div className="mt-4 flex gap-3 overflow-x-auto snap-x snap-mandatory px-4 pb-2 [scrollbar-width:none] sm:justify-center">
          {PHOTOS.map((src, i) => (
            <img
              key={src}
              src={src}
              alt={L.photoAlts[i]}
              loading="lazy"
              className="snap-center shrink-0 w-[78%] sm:w-72 aspect-[4/3] object-cover rounded-2xl"
            />
          ))}
        </div>
      </section>

      <footer className="max-w-xl mx-auto px-4 pt-8 text-[11px] text-[#7D807C] space-y-1.5">
        <div>{L.footer}</div>
        {/* the policy document, not a way to get in touch */}
        <a href={PRIVACY_PATH} target="_blank" rel="noopener" data-track="landing_privacy_link" className="underline underline-offset-2 hover:text-[#1B332A]">
          {t.footer.privacyLink}
        </a>
      </footer>

      {/* the one fixed button: back to the form, not a way to contact */}
      {status !== 'success' && (
        <div
          inert={formOnScreen}
          className={`fixed inset-x-0 bottom-0 z-50 p-3 transition-[opacity,translate] duration-300 ${formOnScreen ? 'opacity-0 translate-y-full pointer-events-none' : ''} pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-gradient-to-t from-[#F6F4EF] via-[#F6F4EF]/90 to-transparent`}
        >
          <button
            type="button"
            onClick={scrollToForm}
            data-track="landing_sticky_to_form"
            className="btn-cta btn-pulse w-full max-w-xl mx-auto flex items-center justify-center gap-2 rounded-full text-base font-bold py-3.5 cursor-pointer"
          >
            {L.sticky}
          </button>
        </div>
      )}
    </div>
  )
}
