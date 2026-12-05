import { useEffect, useState, type FormEvent } from 'react'
import { CheckCircle2, ExternalLink, Gift, MapPin, Phone, Send, X } from 'lucide-react'
import type { Translations } from '../i18n/translations'
import type { Lot } from '../services/lotsService'
import { trackEvent } from '../utils/tracking'
import { sendLead } from '../utils/lead'
import { isValidNational } from '../utils/phone'
import { PhoneInput } from './PhoneInput'
import {
  SALES_PHONE_DISPLAY,
  SALES_PHONE_RAW,
  buildWhatsAppUrl,
  type Lang,
} from '../utils/whatsapp'
import { LocationMap } from './LocationMap'
import { WhatsAppIcon } from './WhatsAppIcon'

interface LocationAndFormSectionProps {
  lang: Lang
  t: Translations
  selectedLot: Lot | null
  onClearLot: () => void
  prefilledComment: string
  buttonContext: string
}

export function LocationAndFormSection({
  lang,
  t,
  selectedLot,
  onClearLot,
  prefilledComment,
  buttonContext,
}: LocationAndFormSectionProps) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [comment, setComment] = useState('')
  // Honeypot field: stays hidden & empty for humans
  const [website, setWebsite] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [phoneBad, setPhoneBad] = useState(false)

  useEffect(() => {
    if (prefilledComment) {
      setComment(prefilledComment)
    }
  }, [prefilledComment])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    const badPhone = !isValidNational(phone)
    setPhoneBad(badPhone)
    if (!name.trim() || badPhone) {
      trackEvent('form_validation_error', {
        form: 'viewing_request',
        ...(selectedLot ? { lot_id: selectedLot.id } : {}),
      })
      if (!badPhone) setStatus('error')
      return
    }

    setStatus('submitting')
    const context = buttonContext || 'viewing_form_direct'
    const ok = await sendLead({
      name,
      phoneDigits: phone,
      comment,
      lotId: selectedLot?.id,
      buttonContext: context,
      lang,
      website,
    })
    trackEvent(ok ? 'form_submit_success' : 'form_submit_error', {
      form: 'viewing_request',
      button_context: context,
      ...(selectedLot ? { lot_id: selectedLot.id } : {}),
    })
    if (!ok) {
      setStatus('error')
      return
    }
    setStatus('success')
    setName('')
    setPhone('')
    setComment('')
  }

  const waFallbackText =
    lang === 'kz'
      ? `Сәлеметсіз бе! Apple Village коттедж қалашығын көруге жазылғым келеді${selectedLot ? ` (учаске ${selectedLot.id})` : ''}.`
      : `Здравствуйте! Хочу записаться на просмотр коттеджного городка Apple Village${selectedLot ? ` (участок ${selectedLot.id})` : ''}.`

  return (
    <section id="location" className="py-16 sm:py-24 bg-[#F6F4EF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Location & Map Card */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <p className="text-xs tracking-[0.2em] uppercase text-[#8A6D3B] font-semibold">
                {t.location.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl leading-[1.15] text-[#171A18]">
                {t.location.title}
              </h2>
              <p className="text-sm sm:text-base text-[#525753] leading-relaxed">
                {t.location.subtitle}
              </p>
            </div>

            {/* Drawn road map with travel times */}
            <LocationMap t={t} />

            <div className="flex items-start gap-2.5 text-sm text-[#3B403C]">
              <MapPin className="w-4 h-4 text-[#8A6D3B] shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-[#171A18]">{t.location.addressLabel}: </span>
                {t.location.addressValue}
              </div>
            </div>

            {/* Location Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {t.location.highlights.map((item) => (
                <div
                  key={item.value}
                  className="rounded-2xl bg-white border border-[#171A18]/8 p-4"
                >
                  <div className="font-display text-lg text-[#1B332A] font-semibold">
                    {item.value}
                  </div>
                  <div className="text-xs text-[#575C58] mt-1 leading-snug">{item.label}</div>
                </div>
              ))}
            </div>

            {/* Map Deep Links & Direct Phone */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://2gis.kz/almaty/geo/70030077008437034"
                target="_blank"
                rel="noopener noreferrer"
                data-track="location_open_2gis"
                className="inline-flex items-center gap-2 rounded-full border border-[#171A18]/15 bg-white hover:border-[#1B332A] px-4 py-2.5 text-xs font-semibold text-[#171A18] transition-colors"
              >
                <span>{t.location.open2gis}</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#8A6D3B]" />
              </a>

              <a
                href="https://yandex.kz/maps/?ll=77.064953%2C43.347236&z=15&pt=77.064953%2C43.347236%2Cpm2rdm"
                target="_blank"
                rel="noopener noreferrer"
                data-track="location_open_yandex_maps"
                className="inline-flex items-center gap-2 rounded-full border border-[#171A18]/15 bg-white hover:border-[#1B332A] px-4 py-2.5 text-xs font-semibold text-[#171A18] transition-colors"
              >
                <span>{t.location.openYandexMaps}</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#8A6D3B]" />
              </a>

              <a
                href={`tel:${SALES_PHONE_RAW}`}
                data-track="location_phone_click"
                className="inline-flex items-center gap-2 rounded-full bg-[#1B332A]/8 hover:bg-[#1B332A]/15 px-4 py-2.5 text-xs font-semibold text-[#1B332A] transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{SALES_PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>

          {/* Right: Viewing Request Form */}
          <div
            id="viewing"
            className="lg:col-span-6 rounded-3xl bg-white border border-[#171A18]/10 p-6 sm:p-8 lg:p-10 shadow-sm"
          >
            {/* the gift: 10 mln ₸ off as pre-finish */}
            <div className="relative overflow-hidden rounded-2xl bg-[#1B332A] text-[#F6F4EF] px-4 py-3.5 sm:px-5 sm:py-4 mb-6 flex items-center gap-3.5">
              <span className="grid place-items-center shrink-0 w-11 h-11 rounded-full bg-[#C9A96E] text-[#141816] shadow-[0_0_18px_rgba(201,169,110,0.6)]">
                <Gift className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <div className="font-display text-xl sm:text-2xl font-bold text-[#F2D9A2] leading-tight">{t.location.offerTitle}</div>
                <div className="text-xs sm:text-sm font-semibold text-[#F6F4EF]/90 leading-snug">{t.location.offerGift}</div>
              </div>
            </div>

            <div className="space-y-2 mb-6">
              <h3 className="font-display text-2xl sm:text-3xl text-[#171A18]">
                {t.location.formTitle}
              </h3>
              <p className="text-sm text-[#575C58] leading-relaxed">
                {t.location.formSubtitle}
              </p>
            </div>

            {selectedLot && (
              <div className="mb-5 flex items-center justify-between gap-3 rounded-2xl bg-[#1B332A]/6 border border-[#1B332A]/20 px-4 py-3 text-xs">
                <div>
                  <span className="text-[#575C58]">{t.location.selectedLotLabel}: </span>
                  <span className="font-semibold text-[#1B332A]">
                    №{selectedLot.number} (уч. {selectedLot.plotNumber} · {selectedLot.id}) · 157 м² + 32 м² терраса · 6 сот.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onClearLot}
                  className="inline-flex items-center gap-1 text-[#6E726E] hover:text-[#171A18] cursor-pointer"
                >
                  <span>{t.location.clearLot}</span>
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {status === 'success' ? (
              <div className="rounded-2xl bg-[#E6F1EB] border border-[#1B332A]/25 p-6 space-y-3">
                <div className="flex items-center gap-2.5 text-[#1B332A] font-semibold">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>{t.location.successTitle}</span>
                </div>
                <p className="text-sm text-[#2E463C] leading-relaxed">
                  {t.location.successDesc}
                </p>
                <a
                  href={buildWhatsAppUrl(waFallbackText, lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="whatsapp_after_form_success"
                  className="btn-wa btn-pulse inline-flex items-center gap-2 rounded-full text-xs px-5 py-2.5 mt-1"
                >
                  <WhatsAppIcon className="w-[18px] h-[18px]" />
                  <span>{t.location.whatsappFallback}</span>
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {/* Honeypot anti-spam trap (hidden from real users, read by Netlify Function) */}
                <div
                  aria-hidden="true"
                  className="absolute -left-[9999px] w-px h-px overflow-hidden opacity-0 pointer-events-none"
                >
                  <label htmlFor="av-website">Website</label>
                  <input
                    id="av-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                <div>
                  <label
                    htmlFor="av-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#4A4F4B] mb-1.5"
                  >
                    {t.location.nameLabel}
                  </label>
                  <input
                    id="av-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.location.namePlaceholder}
                    className="w-full rounded-xl border border-[#171A18]/15 bg-[#FBF9F5] px-4 py-3 text-sm text-[#171A18] placeholder:text-[#989A96] focus:border-[#1B332A] focus:outline-none focus:ring-2 focus:ring-[#1B332A]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="av-phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#4A4F4B] mb-1.5"
                  >
                    {t.location.phoneLabel}
                  </label>
                  <PhoneInput
                    id="av-phone"
                    value={phone}
                    onChange={(d) => {
                      setPhone(d)
                      if (phoneBad && isValidNational(d)) setPhoneBad(false)
                    }}
                    invalid={phoneBad}
                  />
                  <p className={`mt-1.5 text-[11px] leading-snug ${phoneBad ? 'text-[#B5462C] font-semibold' : 'text-[#7D807C]'}`}>
                    {phoneBad ? t.location.phoneInvalid : t.location.phoneHint}
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="av-comment"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#4A4F4B] mb-1.5"
                  >
                    {t.location.commentLabel}
                  </label>
                  <textarea
                    id="av-comment"
                    name="comment"
                    rows={3}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder={t.location.commentPlaceholder}
                    className="w-full rounded-xl border border-[#171A18]/15 bg-[#FBF9F5] px-4 py-3 text-sm text-[#171A18] placeholder:text-[#989A96] focus:border-[#1B332A] focus:outline-none focus:ring-2 focus:ring-[#1B332A]/15 resize-none"
                  />
                </div>

                {status === 'error' && (
                  <div className="rounded-xl bg-[#FDF2EE] border border-[#C76C54]/30 p-4 text-xs text-[#7D3624] space-y-2.5">
                    <p>{t.location.errorDesc}</p>
                    <a
                      href={buildWhatsAppUrl(waFallbackText, lang)}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-track="whatsapp_form_error_fallback"
                      className="inline-flex items-center gap-2 font-semibold text-[#1B332A] underline underline-offset-4"
                    >
                      <WhatsAppIcon className="w-[18px] h-[18px] text-[#25D366]" />
                      <span>{t.location.whatsappFallback}</span>
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  data-track="form_viewing_submit"
                  data-lot-id={selectedLot?.id ?? ''}
                  className="btn-cta btn-pulse w-full inline-flex items-center justify-center gap-2 rounded-full disabled:opacity-60 text-sm py-3.5 px-6 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>
                    {status === 'submitting' ? t.location.submittingBtn : t.location.submitBtn}
                  </span>
                </button>

                <p className="text-[11px] text-[#7D807C] leading-relaxed">
                  {t.location.privacyNote}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
