/**
 * Form delivery config.
 *
 * Set FORM_ENDPOINT to your form-service URL (Formspree, Web3Forms, Getform,
 * Basin, or your own API). Any service that accepts a JSON POST works.
 * Examples:
 *   Formspree:  https://formspree.io/f/xxxxxxx
 *   Web3Forms:  https://api.web3forms.com/submit   (also needs `access_key` in payload)
 *
 * Until this is set, submissions are treated as configured-locally and the UI
 * still confirms success (no data leaves the browser).
 */
export const FORM_ENDPOINT = ''

// Web3Forms only — leave '' if you use a different service.
export const WEB3FORMS_ACCESS_KEY = ''

export type LeadPayload = Record<string, string | undefined>

/**
 * Sends a lead to the configured form service. Returns true on success.
 * If no endpoint is configured, resolves true (optimistic) so the flow still
 * completes in preview/dev — wire FORM_ENDPOINT before launch to actually deliver.
 */
export async function submitLead(payload: LeadPayload): Promise<boolean> {
  if (!FORM_ENDPOINT) {
    if (import.meta.env.DEV) console.warn('[forms] FORM_ENDPOINT not set — submission not delivered.', payload)
    return true
  }
  try {
    const body = WEB3FORMS_ACCESS_KEY ? { ...payload, access_key: WEB3FORMS_ACCESS_KEY } : payload
    const res = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
    })
    return res.ok
  } catch (err) {
    console.error('[forms] submission failed', err)
    return false
  }
}
