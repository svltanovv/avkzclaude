/*
  Kazakhstan phones. Every national number (mobile 70x/747/77x, Almaty 727 …) is 10 digits
  and starts with 7; the field shows a fixed "+7", so we keep only those 10 digits.
  People type the number in every way: 8 707 …, +7 707 …, 7 707 …, 707 … — all of them
  end up as the same 10 digits, so a lead never reaches amoCRM without its last digit.
*/

// real area codes: mobile 700–708, 747, 771–778; landlines 71x–73x (Astana 7172, Almaty 727 …)
const KNOWN_CODE = /^7(0[0-8]|47|7[1-8]|[1-3]\d)/

/** the 10 national digits from whatever was typed or pasted (may be shorter while typing) */
export function toNationalDigits(raw: string, prev = '', plusTyped = false): string {
  let d = raw.replace(/\D/g, '')
  // trunk prefix 8 (8 707 …): national numbers never start with 8
  if (d.startsWith('8')) d = d.slice(1)
  if (d.length > 10 && d[0] === '7' && KNOWN_CODE.test(d.slice(1))) {
    // one digit too many: either the country code was typed again (+7 707 …, 7 707 …)
    // or a digit was added after a number that was already complete — then keep that number
    // (a visitor who started with "+" is typing the country code, e.g. +7 777 …)
    const extraAfterComplete = !plusTyped && prev.length === 10 && KNOWN_CODE.test(prev) && d.startsWith(prev)
    if (!extraAfterComplete) d = d.slice(1)
  }
  return d.slice(0, 10)
}

/** 707 123 45 67 */
export function formatNational(d: string): string {
  const parts = [d.slice(0, 3), d.slice(3, 6), d.slice(6, 8), d.slice(8, 10)].filter(Boolean)
  return parts.join(' ')
}

export const isValidNational = (d: string) => d.length === 10 && d[0] === '7'

/** +77071234567, the form amoCRM and WhatsApp understand */
export const toE164 = (d: string) => `+7${d}`
