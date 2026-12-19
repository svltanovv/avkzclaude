import { Fragment } from 'react'
import { Wallet } from 'lucide-react'
import type { Translations } from '../i18n/translations'

interface PriceLineProps {
  t: Translations
  /** dark background (hero, popup): light red #FF8A7A; otherwise #C0392B */
  dark?: boolean
  /** from sm up both halves go on one line with " · " (only where the block is wide, the hero) */
  oneLineFromSm?: boolean
  className?: string
}

/*
  "Cottages from 110 mln ₸ · installment with a first payment from 36 mln ₸" next to every form,
  so that requests come from people who can afford a cottage. Red accent, bold, a thin frame
  and an icon plate; no animation. On a phone each half is its own line, so the text never breaks
  in the middle of a phrase; the numbers keep "млн ₸" next to them (no-break spaces in the texts).
*/
/**
  A line may break only at an ordinary space: each word is kept whole (so "₸-ден" does not break at the hyphen),
  and no-break spaces in the texts glue "от 36 млн ₸" / "36 млн ₸-ден бастап" into one piece.
*/
export function Words({ text }: { text: string }) {
  const words = text.split(' ')
  return (
    <>
      {words.map((w, i) => (
        // the space stays outside the nowrap span: that is where the line may break
        <Fragment key={i}>
          {i > 0 && ' '}
          <span className="whitespace-nowrap">{w}</span>
        </Fragment>
      ))}
    </>
  )
}

export function PriceLine({ t, dark, oneLineFromSm, className = '' }: PriceLineProps) {
  const half = oneLineFromSm ? 'block sm:inline' : 'block'
  return (
    <p
      className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 text-[15px] font-bold leading-snug tracking-[-0.01em] ${
        dark
          ? 'border-[#FF8A7A]/45 bg-[#FF8A7A]/10 text-[#FF8A7A]'
          : 'border-[#C0392B]/35 bg-[#C0392B]/[0.06] text-[#C0392B]'
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`grid place-items-center shrink-0 w-7 h-7 rounded-lg ${
          dark ? 'bg-[#FF8A7A]/20 text-[#FF8A7A]' : 'bg-[#C0392B] text-white'
        }`}
      >
        <Wallet className="w-4 h-4" />
      </span>
      <span className="min-w-0">
        <span className={half}><Words text={t.price.from} /></span>
        {oneLineFromSm && <span className="hidden sm:inline"> · </span>}
        {/* screen readers hear the halves as one sentence */}
        <span className={oneLineFromSm ? 'sr-only sm:hidden' : 'sr-only'}>, </span>
        <span className={half}><Words text={t.price.installment} /></span>
      </span>
    </p>
  )
}
