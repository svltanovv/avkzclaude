import { useMemo, useState } from 'react'
import { Calculator, Calendar, CheckCircle2, Home } from 'lucide-react'
import type { Translations } from '../i18n/translations'
import { buildCalcWhatsAppUrl, type Lang } from '../utils/whatsapp'
import { WhatsAppIcon } from './WhatsAppIcon'

interface CalculatorSectionProps {
  lang: Lang
  t: Translations
  onRequestSchedule: (summary: string) => void
}

type DownPaymentOption = 30 | 50 | 70 | 100
type PaymentFrequency = 1 | 2 | 3

const INSTALLMENT_DP_OPTIONS: DownPaymentOption[] = [30, 50, 70, 100]
const MORTGAGE_DP_OPTIONS: DownPaymentOption[] = [30, 50, 70]
const FREQUENCY_OPTIONS: PaymentFrequency[] = [1, 2, 3]

const BASE_LIST_PRICE = 120_000_000
const MORTGAGE_FIXED_PRICE = 110_000_000

const FIXED_PRICE_BY_DP: Record<DownPaymentOption, number> = {
  30: 120_000_000,
  50: 115_000_000,
  70: 112_500_000,
  100: 110_000_000,
}

const PRICE_LABEL_BY_DP: Record<DownPaymentOption, string> = {
  30: '120 млн ₸',
  50: '115 млн ₸',
  70: '112,5 млн ₸',
  100: '110 млн ₸',
}

function ruPayments(n: number): string {
  const m10 = n % 10, m100 = n % 100
  if (m10 === 1 && m100 !== 11) return 'платёж'
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'платежа'
  return 'платежей'
}

function formatKzt(value: number): string {
  return `${Math.round(value).toLocaleString('ru-RU')} ₸`
}

function formatMln(value: number): string {
  const mln = value / 1_000_000
  return `${Number.isInteger(mln) ? mln : mln.toLocaleString('ru-RU', { maximumFractionDigits: 1 })} млн ₸`
}

export function CalculatorSection({ lang, t, onRequestSchedule }: CalculatorSectionProps) {
  const [mode, setMode] = useState<'installment' | 'mortgage'>('installment')
  const [downPaymentPct, setDownPaymentPct] = useState<DownPaymentOption>(30)
  const [frequencyMonths, setFrequencyMonths] = useState<PaymentFrequency>(1)
  const [mortgageYears, setMortgageYears] = useState<number>(15)
  const [mortgageRate, setMortgageRate] = useState<number>(16.5)

  const handleModeSwitch = (nextMode: 'installment' | 'mortgage') => {
    setMode(nextMode)
    if (nextMode === 'mortgage' && downPaymentPct === 100) {
      setDownPaymentPct(30)
    }
  }

  const isFullPayment = mode === 'installment' && downPaymentPct === 100

  const calc = useMemo(() => {
    const totalPrice =
      mode === 'installment' ? FIXED_PRICE_BY_DP[downPaymentPct] : MORTGAGE_FIXED_PRICE
    const downPayment = (totalPrice * downPaymentPct) / 100
    const remainder = Math.max(0, totalPrice - downPayment)
    const savings = Math.max(0, BASE_LIST_PRICE - totalPrice)

    if (mode === 'installment') {
      const paymentsCount = downPaymentPct === 100 ? 0 : 12 / frequencyMonths
      const periodicPayment = paymentsCount > 0 ? remainder / paymentsCount : 0
      return {
        totalPrice,
        downPayment,
        remainder,
        savings,
        paymentsCount,
        periodicPayment,
        overpayment: 0,
      }
    }

    const monthlyRate = mortgageRate / 100 / 12
    const n = mortgageYears * 12
    const factor = Math.pow(1 + monthlyRate, n)
    const periodicPayment =
      monthlyRate > 0 ? (remainder * (monthlyRate * factor)) / (factor - 1) : remainder / n
    const overpayment = Math.max(0, periodicPayment * n - remainder)

    return {
      totalPrice,
      downPayment,
      remainder,
      savings,
      paymentsCount: n,
      periodicPayment,
      overpayment,
    }
  }, [mode, downPaymentPct, frequencyMonths, mortgageYears, mortgageRate])

  const frequencyLabel =
    frequencyMonths === 1
      ? t.calculator.freqEvery1
      : frequencyMonths === 2
        ? t.calculator.freqEvery2
        : t.calculator.freqEvery3

  const paymentResultLabel = isFullPayment
    ? t.calculator.fullPaymentTitle
    : mode === 'mortgage'
      ? t.calculator.monthlyPayment
      : frequencyMonths === 1
        ? t.calculator.paymentEvery1
        : frequencyMonths === 2
          ? t.calculator.paymentEvery2
          : t.calculator.paymentEvery3

  const summaryString =
    mode === 'installment'
      ? isFullPayment
        ? `100% оплата — ${formatMln(calc.totalPrice)} (157 м² жилая + 32 м² терраса, 6 соток ИЖС)`
        : `${formatMln(calc.totalPrice)}, ПВ ${downPaymentPct}% (${formatKzt(calc.downPayment)}), рассрочка 0% на 1 год, график: ${frequencyLabel} (${calc.paymentsCount} ${ruPayments(calc.paymentsCount)} по ${formatKzt(calc.periodicPayment)})`
      : `${formatMln(calc.totalPrice)}, ПВ ${downPaymentPct}% (${formatKzt(calc.downPayment)}), ипотека на ${mortgageYears} лет под ${mortgageRate}%, платёж ~${formatKzt(calc.periodicPayment)}/мес`

  const dpOptions = mode === 'installment' ? INSTALLMENT_DP_OPTIONS : MORTGAGE_DP_OPTIONS

  return (
    <section id="calculator" className="py-16 sm:py-24 bg-[#ECE8DF]/70 border-b border-[#171A18]/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs tracking-[0.2em] uppercase text-[#8A6D3B] font-semibold">
              {t.calculator.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] text-[#171A18]">
              {t.calculator.title}
            </h2>
            <p className="text-sm sm:text-base text-[#525753] leading-relaxed">
              {t.calculator.subtitle}
            </p>
          </div>

          {/* Mode Toggle */}
          <div className="inline-flex rounded-full bg-white p-1 border border-[#171A18]/10 self-start lg:self-end shadow-xs">
            <button
              type="button"
              onClick={() => handleModeSwitch('installment')}
              data-track="calc_mode_installment"
              className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                mode === 'installment'
                  ? 'bg-[#1B332A] text-[#F6F4EF]'
                  : 'text-[#474C48] hover:text-[#171A18]'
              }`}
            >
              {t.calculator.modeInstallment}
            </button>
            <button
              type="button"
              onClick={() => handleModeSwitch('mortgage')}
              data-track="calc_mode_mortgage"
              className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                mode === 'mortgage'
                  ? 'bg-[#1B332A] text-[#F6F4EF]'
                  : 'text-[#474C48] hover:text-[#171A18]'
              }`}
            >
              {t.calculator.modeMortgage}
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Controls Panel */}
          <div className="lg:col-span-7 rounded-3xl bg-[#FBF9F5] border border-[#171A18]/10 p-6 sm:p-8 space-y-7">
            {/* Fixed Cottage Spec + Dynamic Fixed Price Banner */}
            <div className="rounded-2xl bg-white border border-[#171A18]/10 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A6D3B]">
                  <Home className="w-3.5 h-3.5" />
                  <span>{t.calculator.fixedSpecBadge}</span>
                </div>
                <div className="text-sm sm:text-[15px] font-semibold text-[#171A18]">
                  {t.calculator.fixedSpecValue}
                </div>
                <p className="text-xs text-[#6E726E]">{t.calculator.priceHint}</p>
              </div>
              <div className="sm:text-right shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#171A18]/8">
                <div className="text-[11px] text-[#7A7D79]">{t.calculator.priceLabel}</div>
                <div className="font-display text-2xl sm:text-[28px] text-[#1B332A] font-semibold leading-tight">
                  {formatMln(calc.totalPrice)}
                </div>
                {calc.savings > 0 && (
                  <div className="inline-block mt-1 rounded-full bg-[#1B332A]/8 px-2.5 py-0.5 text-[11px] font-semibold text-[#1B332A]">
                    {t.calculator.savingsPrefix} {formatMln(calc.savings)}
                  </div>
                )}
              </div>
            </div>

            {/* Discrete Down Payment Options with Fixed Prices: 30% -> 120M, 50% -> 115M, 70% -> 112.5M, 100% -> 110M */}
            <div className="space-y-3">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-sm font-medium text-[#2A2E2B]">
                  {t.calculator.downPaymentLabel}
                </span>
                <div className="text-right">
                  <span className="font-display text-xl sm:text-2xl text-[#171A18] font-semibold">
                    {downPaymentPct}%
                  </span>
                  <span className="text-xs text-[#6E726E] ml-2">
                    ({formatKzt(calc.downPayment)})
                  </span>
                </div>
              </div>

              <div
                className={`grid gap-2.5 ${
                  mode === 'installment'
                    ? 'grid-cols-2 sm:grid-cols-4'
                    : 'grid-cols-3'
                }`}
              >
                {dpOptions.map((pct) => {
                  const active = downPaymentPct === pct
                  return (
                    <button
                      key={pct}
                      type="button"
                      onClick={() => setDownPaymentPct(pct)}
                      data-track={`calc_dp_${pct}`}
                      className={`rounded-2xl border py-3.5 px-3 text-center transition-all cursor-pointer ${
                        active
                          ? 'bg-[#1B332A] text-[#F6F4EF] border-[#1B332A] shadow-sm'
                          : 'bg-white text-[#2A2E2B] border-[#171A18]/12 hover:border-[#1B332A]/45'
                      }`}
                    >
                      <div className="font-display text-xl font-semibold leading-none">{pct}%</div>
                      <div
                        className={`text-[11px] font-semibold mt-1.5 ${
                          active ? 'text-[#E6D1A7]' : 'text-[#1B332A]'
                        }`}
                      >
                        {mode === 'installment'
                          ? PRICE_LABEL_BY_DP[pct]
                          : formatMln(MORTGAGE_FIXED_PRICE)}
                      </div>
                      <div
                        className={`text-[10px] mt-0.5 ${
                          active ? 'text-[#DCE3DF]/75' : 'text-[#7A7D79]'
                        }`}
                      >
                        {pct === 100 ? t.calculator.fullPaymentBadge : t.calculator.dpShort}
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Installment Fixed Term (1 Year) + Payment Frequency (1 / 2 / 3 months) OR Mortgage Controls */}
            {mode === 'installment' ? (
              <div className="space-y-4">
                <div className="rounded-2xl bg-[#1B332A]/6 border border-[#1B332A]/15 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-2 font-semibold text-[#1B332A]">
                    <CheckCircle2 className="w-4 h-4 text-[#8A6D3B]" />
                    <span>{t.calculator.fixedTermLabel}</span>
                  </span>
                  <span className="font-semibold text-[#8A6D3B]">0%</span>
                </div>

                {!isFullPayment ? (
                  <div className="space-y-3">
                    <span className="block text-sm font-medium text-[#2A2E2B]">
                      {t.calculator.frequencyLabel}
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {FREQUENCY_OPTIONS.map((freq) => {
                        const active = frequencyMonths === freq
                        const count = 12 / freq
                        const label =
                          freq === 1
                            ? t.calculator.freqEvery1
                            : freq === 2
                              ? t.calculator.freqEvery2
                              : t.calculator.freqEvery3
                        return (
                          <button
                            key={freq}
                            type="button"
                            onClick={() => setFrequencyMonths(freq)}
                            data-track={`calc_freq_${freq}m`}
                            className={`rounded-2xl border py-3 px-3.5 text-left transition-all cursor-pointer ${
                              active
                                ? 'bg-[#1B332A] text-[#F6F4EF] border-[#1B332A] shadow-sm'
                                : 'bg-white text-[#2A2E2B] border-[#171A18]/12 hover:border-[#1B332A]/45'
                            }`}
                          >
                            <div className="text-xs sm:text-sm font-semibold leading-snug">
                              {label}
                            </div>
                            <div
                              className={`text-[11px] mt-1 ${
                                active ? 'text-[#D5B883]' : 'text-[#7A7D79]'
                              }`}
                            >
                              {count} {lang === 'kz' ? t.calculator.paymentsUnit : ruPayments(count)}
                            </div>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="rounded-2xl bg-[#F6EEDB]/70 border border-[#C9A96E]/40 p-4 text-xs sm:text-sm text-[#57421B] leading-relaxed">
                    {t.calculator.fullPaymentNote}
                  </div>
                )}
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <label htmlFor="calc-years" className="text-sm font-medium text-[#2A2E2B]">
                      {t.calculator.termYearsLabel}
                    </label>
                    <span className="font-display text-xl text-[#171A18] font-semibold">
                      {mortgageYears} {t.calculator.yearsUnit}
                    </span>
                  </div>
                  <input
                    id="calc-years"
                    type="range"
                    min={5}
                    max={20}
                    step={1}
                    value={mortgageYears}
                    onChange={(e) => setMortgageYears(Number(e.target.value))}
                    data-track="calc_term_mortgage_change"
                    className="av-range"
                  />
                  <div className="flex items-center justify-between text-[11px] text-[#7A7D79]">
                    <span>5 {t.calculator.yearsUnit}</span>
                    <span>20 {t.calculator.yearsUnit}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <label htmlFor="calc-rate" className="text-sm font-medium text-[#2A2E2B]">
                      {t.calculator.rateLabel}
                    </label>
                    <span className="font-display text-xl text-[#171A18] font-semibold">
                      {mortgageRate.toFixed(1)}%
                    </span>
                  </div>
                  <input
                    id="calc-rate"
                    type="range"
                    min={7}
                    max={21}
                    step={0.5}
                    value={mortgageRate}
                    onChange={(e) => setMortgageRate(Number(e.target.value))}
                    data-track="calc_rate_change"
                    className="av-range"
                  />
                  <div className="flex items-center justify-between text-[11px] text-[#7A7D79]">
                    <span>7%</span>
                    <span>16.5%</span>
                    <span>21%</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Summary Card */}
          <div className="lg:col-span-5 rounded-3xl bg-[#1B332A] text-[#F6F4EF] p-6 sm:p-8 flex flex-col justify-between gap-6 border border-[#2A4D3E]">
            <div className="space-y-5">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#D5B883]">
                <Calculator className="w-4 h-4" />
                <span>
                  {mode === 'installment'
                    ? isFullPayment
                      ? t.calculator.resultTitleFull
                      : t.calculator.resultTitleInstallment
                    : t.calculator.resultTitleMortgage}
                </span>
              </div>

              <div className="pb-5 border-b border-white/12">
                <div className="text-xs text-[#DCE3DF]/75">{paymentResultLabel}</div>
                <div className="font-display text-3xl sm:text-4xl text-[#F6F4EF] mt-1">
                  {isFullPayment ? formatKzt(calc.totalPrice) : formatKzt(calc.periodicPayment)}
                </div>
                {mode === 'installment' && !isFullPayment && (
                  <div className="text-xs text-[#D5B883] mt-1">
                    {calc.paymentsCount} {lang === 'kz' ? t.calculator.paymentsUnit : ruPayments(calc.paymentsCount)} · {frequencyLabel}
                  </div>
                )}
              </div>

              <dl className="space-y-3 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#DCE3DF]/75">{t.calculator.priceLabel}</dt>
                  <dd className="font-semibold text-[#F6F4EF]">{formatKzt(calc.totalPrice)}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#DCE3DF]/75">
                    {t.calculator.downPaymentAmount} ({downPaymentPct}%)
                  </dt>
                  <dd className="font-semibold text-[#F6F4EF]">{formatKzt(calc.downPayment)}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#DCE3DF]/75">{t.calculator.remainderAmount}</dt>
                  <dd className="font-semibold text-[#F6F4EF]">{formatKzt(calc.remainder)}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#DCE3DF]/75">{t.calculator.overpayment}</dt>
                  <dd className="font-semibold text-[#D5B883]">
                    {mode === 'installment'
                      ? t.calculator.zeroOverpayment
                      : formatKzt(calc.overpayment)}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => onRequestSchedule(summaryString)}
                data-track="calc_request_schedule"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#C9A96E] hover:bg-[#D8BB84] text-[#141816] font-semibold text-sm py-3.5 px-5 transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>{t.calculator.ctaRequestSchedule}</span>
              </button>

              <a
                href={buildCalcWhatsAppUrl(mode, summaryString, lang)}
                target="_blank"
                rel="noopener noreferrer"
                data-track="whatsapp_calc_inquiry"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-white/20 hover:bg-white/8 text-[#F6F4EF] font-medium text-sm py-3 px-5 transition-colors"
              >
                <WhatsAppIcon className="w-[18px] h-[18px] text-[#25D366]" />
                <span>{t.calculator.ctaWhatsAppCalc}</span>
              </a>

              <p className="text-[11px] text-[#DCE3DF]/60 leading-relaxed pt-1">
                {t.calculator.disclaimer}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
