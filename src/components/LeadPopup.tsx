import { useEffect, useRef, useState, type FocusEvent, type FormEvent } from 'react'
import { CheckCircle2, Gift, Send, X } from 'lucide-react'
import type { Translations } from '../i18n/translations'
import { PriceLine } from './PriceLine'
import type { Lang } from '../utils/site'
import { leadAlreadySent, sendLead } from '../utils/lead'
import { isValidNational } from '../utils/phone'
import { trackEvent } from '../utils/tracking'
import { PhoneInput } from './PhoneInput'
import { ConsentCheckbox } from './ConsentCheckbox'

/*
  The gift offer pops up once per visit:
  - after 30 s on the page (enough to see the houses, not long enough to leave), or
  - on desktop, when the cursor heads to close the tab (after the first 12 s).
  It waits while the visitor is typing in a form or looking at the request form,
  and never shows to someone who has already sent a request.
*/
const SHOW_AFTER_MS = 30_000
const EXIT_INTENT_AFTER_MS = 12_000
const SEEN_KEY = 'avOfferPopupSeen'

const seen = () => {
  try { return sessionStorage.getItem(SEEN_KEY) === '1' } catch { return false }
}

export function LeadPopup({ lang, t }: { lang: Lang; t: Translations }) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [phoneBad, setPhoneBad] = useState(false)
  const [nameBad, setNameBad] = useState(false)
  // ticked by default; if the visitor unticks it, the form is blocked with an error under the box
  const [consent, setConsent] = useState(true)
  const [consentBad, setConsentBad] = useState(false)
  const [website, setWebsite] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const openedVia = useRef('timer')

  useEffect(() => {
    if (seen() || leadAlreadySent()) return
    const start = performance.now()
    let timer = 0

    // not now: the visitor is typing, the request form is on screen, or the video tour is playing / on screen
    const onScreen = (el: HTMLElement | null) => {
      if (!el) return false
      const r = el.getBoundingClientRect()
      return r.top < innerHeight * 0.8 && r.bottom > innerHeight * 0.2
    }
    const busy = () => {
      const a = document.activeElement
      if (a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA')) return true
      if (onScreen(document.getElementById('viewing'))) return true
      const video = document.getElementById('video-tour-player')
      if (video && (video.querySelector('iframe') || onScreen(video))) return true
      return false
    }
    const show = (via: string) => {
      if (seen() || leadAlreadySent()) return cleanup()
      if (busy()) {
        window.clearTimeout(timer)
        timer = window.setTimeout(() => show(via), 8000)
        return
      }
      try { sessionStorage.setItem(SEEN_KEY, '1') } catch { /* private mode */ }
      openedVia.current = via
      setOpen(true)
      trackEvent('offer_popup_shown', { via })
      cleanup()
    }
    const onLeave = (e: MouseEvent) => {
      if (e.relatedTarget === null && e.clientY <= 0 && performance.now() - start > EXIT_INTENT_AFTER_MS) show('exit_intent')
    }
    const cleanup = () => {
      window.clearTimeout(timer)
      document.removeEventListener('mouseout', onLeave)
    }
    timer = window.setTimeout(() => show('timer'), SHOW_AFTER_MS)
    if (window.matchMedia('(pointer: fine)').matches) document.addEventListener('mouseout', onLeave)
    return cleanup
  }, [])

  // Esc closes, the page under the window stays still
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  /*
    Phone keyboard: visualViewport shrinks when it opens. The window then fits the visible area
    (max height = visible height - 8px, scrolls inside), the offer paragraph hides and the header gets tighter.
    The "full" height is the largest innerHeight seen: with interactive-widget=resizes-content
    Android Chrome shrinks innerHeight together with the keyboard, so comparing to the current one would never fire.
  */
  const [vv, setVv] = useState<{ height: number; top: number; keyboard: boolean } | null>(null)
  useEffect(() => {
    const viewport = window.visualViewport
    if (!open || !viewport) return
    let fullHeight = window.innerHeight
    const update = () => {
      fullHeight = Math.max(fullHeight, window.innerHeight)
      setVv({ height: viewport.height, top: viewport.offsetTop, keyboard: viewport.height < 0.75 * fullHeight })
    }
    const onRotate = () => { fullHeight = 0; window.setTimeout(update, 300) }
    update()
    viewport.addEventListener('resize', update)
    viewport.addEventListener('scroll', update)
    window.addEventListener('orientationchange', onRotate)
    return () => {
      viewport.removeEventListener('resize', update)
      viewport.removeEventListener('scroll', update)
      window.removeEventListener('orientationchange', onRotate)
    }
  }, [open])
  const keyboard = !!vv?.keyboard
  const isPhone = typeof window !== 'undefined' && window.matchMedia('(max-width: 639.98px)').matches

  // the focused field goes to the middle of the window once the keyboard has opened
  const centerField = (e: FocusEvent<HTMLFormElement>) => {
    const el = e.target
    if (!(el instanceof HTMLInputElement) || el.type === 'checkbox') return
    window.setTimeout(() => el.scrollIntoView({ block: 'center', behavior: 'smooth' }), 300)
  }

  const close = () => {
    setOpen(false)
    if (status !== 'success') trackEvent('offer_popup_closed', { via: openedVia.current })
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const badPhone = !isValidNational(phone)
    const badName = !name.trim()
    setPhoneBad(badPhone)
    setNameBad(badName)
    setConsentBad(!consent)
    if (badPhone || badName || !consent) return
    setStatus('submitting')
    const context = `offer_popup_${openedVia.current}`
    const ok = await sendLead({
      name,
      phoneDigits: phone,
      comment: 'Акция: предчистовая отделка в подарок (скидка 10 000 000 ₸)',
      buttonContext: context,
      lang,
      website,
    })
    trackEvent(ok ? 'form_submit_success' : 'form_submit_error', { form: 'offer_popup', button_context: context })
    if (ok) setConsent(true)
    setStatus(ok ? 'success' : 'error')
  }

  if (!open) return null
  const L = t.location

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={L.offerTitle}
      onClick={close}
      // no backdrop-blur: on Android Chrome a blurred layer let other layers (the YouTube iframe) show through
      // on a phone the backdrop covers exactly the visible area, so the window sits right above the keyboard
      style={isPhone && vv ? { top: vv.top, bottom: 'auto', height: vv.height } : undefined}
      className="offer-backdrop fixed inset-0 z-[70] grid place-items-end sm:place-items-center bg-[#0B0F0D]/80 p-0 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        // isolation + translateZ(0): the window is its own layer above everything on the page
        style={{ isolation: 'isolate', transform: 'translateZ(0)', ...(isPhone && vv ? { maxHeight: `${Math.max(240, vv.height - 8)}px` } : {}) }}
        className="offer-pop relative w-full sm:max-w-[440px] max-h-[92dvh] overflow-y-auto overscroll-contain rounded-t-3xl sm:rounded-3xl bg-[#141816] text-[#F6F4EF] border border-[#C9A96E]/40 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]"
      >
        <button
          type="button"
          onClick={close}
          aria-label={L.offerClose}
          className="absolute right-3 top-3 z-10 grid place-items-center w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* the gift */}
        {/* the gift; with the keyboard open the header is tighter and the paragraph is hidden */}
        <div className={`relative overflow-hidden px-6 sm:px-7 bg-[radial-gradient(120%_100%_at_50%_0%,#2A5243_0%,#173328_55%,#141816_100%)] ${keyboard ? 'pt-4 pb-3 pr-14' : 'pt-7 pb-5'}`}>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C9A96E]/15 border border-[#C9A96E]/50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#F2D9A2]">
            <Gift className="w-3.5 h-3.5" />
            {L.offerBadge}
          </span>
          <div className={`font-display font-bold leading-[1.02] text-[#F2D9A2] ${keyboard ? 'mt-2 text-[26px]' : 'mt-3 text-[34px] sm:text-[40px]'}`}>
            {L.offerTitle}
          </div>
          <div className={`font-bold text-white leading-snug ${keyboard ? 'mt-1 text-base' : 'mt-1.5 text-lg sm:text-xl'}`}>{L.offerGift}</div>
          {/* the price under the discount: stays with the keyboard open too, so it is always next to the button */}
          <PriceLine t={t} dark className={keyboard ? 'mt-2 !py-1.5' : 'mt-3'} />
          {!keyboard && <p className="mt-2 text-sm text-[#DCE3DF]/85 leading-snug">{L.offerText}</p>}
        </div>

        <div className={`px-6 sm:px-7 ${keyboard ? 'pb-4 pt-3' : 'pb-6 pt-5'}`}>
          {status === 'success' ? (
            <div className="rounded-2xl bg-[#1B332A] border border-[#C9A96E]/40 p-5 space-y-2">
              <div className="flex items-center gap-2 font-semibold text-[#F2D9A2]">
                <CheckCircle2 className="w-5 h-5" />
                {L.successTitle}
              </div>
              <p className="text-sm text-[#DCE3DF]/90">{L.offerSuccess}</p>
              <button type="button" onClick={close} className="mt-2 text-sm font-semibold underline underline-offset-4 cursor-pointer">
                {L.offerClose}
              </button>
            </div>
          ) : (
            <form onSubmit={submit} onFocus={centerField} noValidate className="space-y-3.5">
              <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden opacity-0 pointer-events-none">
                <label htmlFor="offer-website">Website</label>
                <input id="offer-website" type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
              </div>
              <div>
                <label htmlFor="offer-name" className="block text-[11px] font-semibold uppercase tracking-wider text-[#D5B883] mb-1.5">
                  {L.nameLabel}
                </label>
                <input
                  id="offer-name"
                  type="text"
                  autoComplete="given-name"
                  value={name}
                  onChange={(e) => { setName(e.target.value); if (nameBad) setNameBad(false) }}
                  placeholder={L.namePlaceholder}
                  aria-invalid={nameBad || undefined}
                  className={`w-full rounded-xl border bg-white/[0.06] px-3.5 py-3 text-base sm:text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:border-[#C9A96E] focus:ring-[#C9A96E]/25 ${
                    nameBad ? 'border-[#C76C54] ring-2 ring-[#C76C54]/20' : 'border-white/20'
                  }`}
                />
              </div>
              <div>
                <label htmlFor="offer-phone" className="block text-[11px] font-semibold uppercase tracking-wider text-[#D5B883] mb-1.5">
                  {L.phoneLabel}
                </label>
                <PhoneInput
                  id="offer-phone"
                  dark
                  value={phone}
                  onChange={(d) => { setPhone(d); if (phoneBad && isValidNational(d)) setPhoneBad(false) }}
                  invalid={phoneBad}
                />
                <p className={`mt-1.5 text-[11px] leading-snug ${phoneBad ? 'text-[#F0A08A] font-semibold' : 'text-white/50'}`}>
                  {phoneBad ? L.phoneInvalid : L.phoneHint}
                </p>
              </div>

              <ConsentCheckbox
                id="offer-consent"
                dark
                checked={consent}
                onChange={(c) => { setConsent(c); if (c) setConsentBad(false) }}
                invalid={consentBad}
                label={L.consentLabel}
                linkText={L.consentLink}
                error={L.consentRequired}
              />

              {status === 'error' && <p className="text-xs text-[#F0A08A]">{L.errorDesc}</p>}

              <button
                type="submit"
                disabled={status === 'submitting'}
                data-track="offer_popup_submit"
                className="btn-cta btn-pulse w-full inline-flex items-center justify-center gap-2 rounded-full text-base font-bold py-4 px-6 cursor-pointer disabled:opacity-60"
              >
                <Send className="w-4 h-4" />
                {status === 'submitting' ? L.submittingBtn : L.offerCta}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
