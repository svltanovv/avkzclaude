import { getClientIds, getStoredUtmParams } from './tracking'
import { toE164 } from './phone'

export interface LeadInput {
  name: string
  /** the 10 national digits */
  phoneDigits: string
  comment?: string
  lotId?: string
  buttonContext: string
  lang: string
  website?: string // honeypot
}

const SENT_KEY = 'avLeadSent'

export const leadAlreadySent = () => {
  try { return localStorage.getItem(SENT_KEY) === '1' } catch { return false }
}

/** sends a lead to the Cloudflare Pages Function functions/api/submit-lead.ts (and on to amoCRM); true when it was accepted */
export async function sendLead(input: LeadInput): Promise<boolean> {
  const payload = {
    name: input.name.trim(),
    phone: toE164(input.phoneDigits),
    comment: (input.comment ?? '').trim(),
    lotId: input.lotId ?? '',
    buttonContext: input.buttonContext,
    lang: input.lang,
    pageUrl: window.location.href,
    website: input.website ?? '',
    utm: getStoredUtmParams(),
    clientIds: getClientIds(),
  }
  try {
    const response = await fetch('/api/submit-lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (!response.ok) return false
    try { localStorage.setItem(SENT_KEY, '1') } catch { /* private mode */ }
    return true
  } catch {
    return false
  }
}
