import { Check } from 'lucide-react'
import { PRIVACY_PATH } from '../utils/lang'

interface ConsentCheckboxProps {
  id: string
  checked: boolean
  onChange: (checked: boolean) => void
  /** show the error under the box (the form was sent without the tick) */
  invalid?: boolean
  label: string
  /** the word in brackets after the label, a link to the policy (new tab) */
  linkText: string
  linkHref?: string
  error: string
  /** light text for the dark popup */
  dark?: boolean
}

/** consent to personal data processing: the forms start with it ticked; unticked, the form is not sent */
export function ConsentCheckbox({ id, checked, onChange, invalid, label, linkText, linkHref = PRIVACY_PATH, error, dark }: ConsentCheckboxProps) {
  const errorId = `${id}-error`
  return (
    <div>
      <label htmlFor={id} className="flex items-start gap-2.5 cursor-pointer select-none">
        <span className="relative mt-0.5 shrink-0 w-5 h-5">
          <input
            id={id}
            type="checkbox"
            checked={checked}
            onChange={(e) => onChange(e.target.checked)}
            aria-invalid={invalid || undefined}
            aria-describedby={invalid ? errorId : undefined}
            className={`peer appearance-none w-5 h-5 rounded-md border-2 cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 ${
              dark
                ? 'bg-white/[0.06] checked:bg-[#C9A96E] checked:border-[#C9A96E] focus-visible:ring-[#C9A96E]/40'
                : 'bg-[#FBF9F5] checked:bg-[#1B332A] checked:border-[#1B332A] focus-visible:ring-[#1B332A]/25'
            } ${invalid ? 'border-[#C76C54]' : dark ? 'border-white/35' : 'border-[#171A18]/30'}`}
          />
          <Check
            strokeWidth={3}
            className={`pointer-events-none absolute inset-0 m-auto w-3.5 h-3.5 opacity-0 peer-checked:opacity-100 ${dark ? 'text-[#141816]' : 'text-white'}`}
          />
        </span>
        <span className={`text-[13px] leading-snug ${dark ? 'text-white/85' : 'text-[#4A4F4B]'}`}>
          {label} (
          {/* a link inside the label opens the policy and does not toggle the box (interactive content is not a label target) */}
          <a
            href={linkHref}
            target="_blank"
            rel="noopener"
            onClick={(e) => e.stopPropagation()}
            data-track={`privacy_link_${id}`}
            className={`underline underline-offset-2 cursor-pointer ${dark ? 'text-[#F2D9A2] hover:text-white' : 'text-[#1B332A] hover:text-[#C9A96E]'}`}
          >
            {linkText}
          </a>
          )
        </span>
      </label>
      {invalid && (
        <p id={errorId} role="alert" className={`mt-1.5 text-[11px] leading-snug font-semibold ${dark ? 'text-[#F0A08A]' : 'text-[#B5462C]'}`}>
          {error}
        </p>
      )}
    </div>
  )
}
