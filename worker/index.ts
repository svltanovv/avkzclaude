/*
  Cloudflare Worker with static assets (wrangler.toml → [assets], directory ./dist).
  - POST /api/submit-lead — takes a lead from the site forms and creates it in amoCRM (REST API v4).
    Without AMOCRM_SUBDOMAIN / AMOCRM_ACCESS_TOKEN it runs in dry-run mode: the lead is accepted
    and only written to the Worker log (Cloudflare dashboard → Workers → avkzclaude → Logs).
  - everything else is served by the assets binding (the built site from dist/, SPA fallback to index.html).
  Only /api/* reaches this code first (run_worker_first); other requests are answered by the assets directly.
  Secrets are set in the Cloudflare dashboard (Settings → Variables and Secrets), never in wrangler.toml.
*/

interface Env {
  /** static assets binding from [assets] in wrangler.toml */
  ASSETS: { fetch: typeof fetch }
  AMOCRM_SUBDOMAIN?: string
  AMOCRM_ACCESS_TOKEN?: string
  AMOCRM_PIPELINE_ID?: string
  AMOCRM_STATUS_ID?: string
  // optional amoCRM custom field IDs
  AMOCRM_CF_UTM_SOURCE?: string
  AMOCRM_CF_UTM_MEDIUM?: string
  AMOCRM_CF_UTM_CAMPAIGN?: string
  AMOCRM_CF_UTM_CONTENT?: string
  AMOCRM_CF_UTM_TERM?: string
  AMOCRM_CF_YM_CLIENT_ID?: string
  AMOCRM_CF_GA_CLIENT_ID?: string
  AMOCRM_CF_LOT_ID?: string
  AMOCRM_CF_BUTTON_CONTEXT?: string
}

interface LeadRequestPayload {
  name?: string
  phone?: string
  comment?: string
  lotId?: string
  buttonContext?: string
  lang?: string
  pageUrl?: string
  // Honeypot field: must remain empty for real visitors
  website?: string
  utm?: {
    utm_source?: string
    utm_medium?: string
    utm_campaign?: string
    utm_content?: string
    utm_term?: string
  }
  clientIds?: {
    ymClientId?: string
    gaClientId?: string
  }
}

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' },
  })
}

function buildCustomFields(payload: LeadRequestPayload, env: Env) {
  const mapping: Array<[Exclude<keyof Env, 'ASSETS'>, string | undefined]> = [
    ['AMOCRM_CF_UTM_SOURCE', payload.utm?.utm_source],
    ['AMOCRM_CF_UTM_MEDIUM', payload.utm?.utm_medium],
    ['AMOCRM_CF_UTM_CAMPAIGN', payload.utm?.utm_campaign],
    ['AMOCRM_CF_UTM_CONTENT', payload.utm?.utm_content],
    ['AMOCRM_CF_UTM_TERM', payload.utm?.utm_term],
    ['AMOCRM_CF_YM_CLIENT_ID', payload.clientIds?.ymClientId],
    ['AMOCRM_CF_GA_CLIENT_ID', payload.clientIds?.gaClientId],
    ['AMOCRM_CF_LOT_ID', payload.lotId],
    ['AMOCRM_CF_BUTTON_CONTEXT', payload.buttonContext],
  ]

  const fields: Array<{ field_id: number; values: Array<{ value: string }> }> = []

  for (const [envKey, value] of mapping) {
    const fieldIdRaw = env[envKey]
    if (fieldIdRaw && /^\d+$/.test(fieldIdRaw) && value) {
      fields.push({
        field_id: Number(fieldIdRaw),
        values: [{ value: value.slice(0, 250) }],
      })
    }
  }

  return fields
}

async function handleSubmitLead(request: Request, env: Env): Promise<Response> {
  if (request.method !== 'POST') {
    return jsonResponse({ ok: false, error: 'Method Not Allowed' }, 405)
  }

  let payload: LeadRequestPayload
  try {
    payload = (await request.json()) as LeadRequestPayload
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid JSON payload' }, 400)
  }

  // Honeypot anti-spam trap: silently accept and discard bot submissions
  if (payload.website && payload.website.trim().length > 0) {
    return jsonResponse({ ok: true, status: 'accepted' }, 200)
  }

  const name = (payload.name ?? '').trim().slice(0, 120)
  // one format for amoCRM: +7 and the 10 national digits (8 707 …, +7 707 …, 707 … all become +77071234567)
  const rawPhone = (payload.phone ?? '').trim().slice(0, 40)
  let digitsOnly = rawPhone.replace(/\D/g, '')
  if (digitsOnly.length === 11 && (digitsOnly[0] === '8' || digitsOnly[0] === '7')) digitsOnly = digitsOnly.slice(1)
  const phone = digitsOnly.length === 10 ? `+7${digitsOnly}` : rawPhone

  if (!name || digitsOnly.length !== 10) {
    return jsonResponse({ ok: false, error: 'Valid name and phone are required' }, 422)
  }

  const subdomain = env.AMOCRM_SUBDOMAIN
  const accessToken = env.AMOCRM_ACCESS_TOKEN
  const pipelineIdRaw = env.AMOCRM_PIPELINE_ID
  const statusIdRaw = env.AMOCRM_STATUS_ID
  const ip = request.headers.get('CF-Connecting-IP')

  const leadName = payload.lotId
    ? `Apple Village — Заявка (${payload.lotId}) — ${name}`
    : `Apple Village — Заявка с сайта — ${name}`

  const noteLines = [
    `Заявка с сайта home.applevillage.kz`,
    `Имя: ${name}`,
    `Телефон: ${phone}`,
    payload.lotId ? `Выбранный лот: ${payload.lotId}` : null,
    payload.buttonContext ? `Контекст кнопки/формы: ${payload.buttonContext}` : null,
    payload.comment ? `Комментарий: ${payload.comment.trim().slice(0, 500)}` : null,
    payload.lang ? `Язык сайта: ${payload.lang.toUpperCase()}` : null,
    payload.utm?.utm_source ? `utm_source: ${payload.utm.utm_source}` : null,
    payload.utm?.utm_medium ? `utm_medium: ${payload.utm.utm_medium}` : null,
    payload.utm?.utm_campaign ? `utm_campaign: ${payload.utm.utm_campaign}` : null,
    payload.utm?.utm_content ? `utm_content: ${payload.utm.utm_content}` : null,
    payload.utm?.utm_term ? `utm_term: ${payload.utm.utm_term}` : null,
    payload.clientIds?.ymClientId ? `Yandex Metrika ClientID: ${payload.clientIds.ymClientId}` : null,
    payload.clientIds?.gaClientId ? `GA4 ClientID: ${payload.clientIds.gaClientId}` : null,
    payload.pageUrl ? `Страница: ${payload.pageUrl}` : null,
    ip ? `IP: ${ip}` : null,
  ].filter(Boolean)

  // MVP fallback when amoCRM credentials have not yet been configured in Cloudflare
  if (!subdomain || !accessToken) {
    console.log('[submit-lead][dry-run] amoCRM credentials not configured yet:', {
      leadName,
      phone,
      lotId: payload.lotId ?? null,
      buttonContext: payload.buttonContext ?? null,
      utm: payload.utm ?? {},
      clientIds: payload.clientIds ?? {},
      // goes into the lead's note in amoCRM (layout, calculation, offer …)
      comment: payload.comment?.trim().slice(0, 500) ?? '',
    })
    return jsonResponse({
      ok: true,
      mode: 'dry-run',
      message: 'Lead accepted (configure AMOCRM_SUBDOMAIN and AMOCRM_ACCESS_TOKEN in the Cloudflare Worker to forward to amoCRM v4)',
    })
  }

  const baseUrl = `https://${subdomain.replace(/^https?:\/\//, '').replace(/\.amocrm\..*$/, '')}.amocrm.ru`
  const customFields = buildCustomFields(payload, env)

  const complexLeadBody: Array<Record<string, unknown>> = [
    {
      name: leadName,
      ...(pipelineIdRaw && /^\d+$/.test(pipelineIdRaw) ? { pipeline_id: Number(pipelineIdRaw) } : {}),
      ...(statusIdRaw && /^\d+$/.test(statusIdRaw) ? { status_id: Number(statusIdRaw) } : {}),
      ...(customFields.length > 0 ? { custom_fields_values: customFields } : {}),
      _embedded: {
        tags: [{ name: 'Apple Village' }, { name: 'home.applevillage.kz' }],
        contacts: [
          {
            name,
            custom_fields_values: [
              {
                field_code: 'PHONE',
                values: [{ value: phone, enum_code: 'MOB' }],
              },
            ],
          },
        ],
      },
    },
  ]

  try {
    const createRes = await fetch(`${baseUrl}/api/v4/leads/complex`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(complexLeadBody),
    })

    if (!createRes.ok) {
      const errorText = await createRes.text()
      console.error('[submit-lead] amoCRM complex lead failed:', createRes.status, errorText)
      return jsonResponse({ ok: false, error: 'CRM integration error' }, 502)
    }

    const created = (await createRes.json()) as Array<{ id?: number }>
    const leadId = created?.[0]?.id

    if (leadId) {
      await fetch(`${baseUrl}/api/v4/leads/${leadId}/notes`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify([
          {
            note_type: 'common',
            params: {
              text: noteLines.join('\n'),
            },
          },
        ]),
      })
    }

    return jsonResponse({ ok: true, mode: 'amocrm', leadId: leadId ?? null }, 200)
  } catch (err) {
    console.error('[submit-lead] Unexpected error calling amoCRM:', err)
    return jsonResponse({ ok: false, error: 'Upstream CRM request failed' }, 502)
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url)
    if (pathname === '/api/submit-lead') return handleSubmitLead(request, env)
    return env.ASSETS.fetch(request)
  },
}
