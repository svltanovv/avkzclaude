import { useRef } from 'react'
import { formatNational, toNationalDigits } from '../utils/phone'

interface PhoneInputProps {
  id: string
  /** the national digits, without +7 */
  value: string
  onChange: (digits: string) => void
  invalid?: boolean
  dark?: boolean
  autoFocus?: boolean
}

/** phone field with a fixed +7: whatever the visitor types (8…, +7…, 7…), 10 digits reach the CRM */
export function PhoneInput({ id, value, onChange, invalid, dark, autoFocus }: PhoneInputProps) {
  // the field hides "+", so remember that the visitor started with it (+7 777 … has 11 digits)
  const plusTyped = useRef(false)
  return (
    <div
      className={`flex items-stretch rounded-xl border overflow-hidden focus-within:ring-2 ${
        dark
          ? 'border-white/20 bg-white/[0.06] focus-within:border-[#C9A96E] focus-within:ring-[#C9A96E]/25'
          : 'border-[#171A18]/15 bg-[#FBF9F5] focus-within:border-[#1B332A] focus-within:ring-[#1B332A]/15'
      } ${invalid ? '!border-[#C76C54] ring-2 ring-[#C76C54]/20' : ''}`}
    >
      <span
        className={`grid place-items-center px-3.5 text-sm font-bold select-none border-r ${
          dark ? 'text-[#F2D9A2] border-white/15 bg-white/[0.04]' : 'text-[#1B332A] border-[#171A18]/10 bg-[#F1EDE4]'
        }`}
      >
        +7
      </span>
      <input
        id={id}
        name="phone"
        type="tel"
        inputMode="numeric"
        autoComplete="tel"
        required
        autoFocus={autoFocus}
        value={formatNational(value)}
        onChange={(e) => {
          const raw = e.target.value
          if (raw.includes('+')) plusTyped.current = true
          const next = toNationalDigits(raw, value, plusTyped.current)
          if (!next) plusTyped.current = raw.includes('+')
          onChange(next)
        }}
        placeholder="707 123 45 67"
        aria-invalid={invalid || undefined}
        className={`min-w-0 flex-1 bg-transparent px-3.5 py-3 text-base sm:text-sm tracking-wide focus:outline-none ${
          dark ? 'text-white placeholder:text-white/35' : 'text-[#171A18] placeholder:text-[#989A96]'
        }`}
      />
    </div>
  )
}
