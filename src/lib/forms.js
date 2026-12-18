// Form validation and submission helpers shared by the Contact and Join forms.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^[+()\-.\s\d]{7,20}$/

// rules: { field: { label, required, email, phone, maxLength } }
export function validate(values, rules) {
  const errors = {}
  for (const [name, r] of Object.entries(rules)) {
    const raw = values[name]
    const v = Array.isArray(raw) ? raw : String(raw ?? '').trim()
    if (r.required && (Array.isArray(v) ? v.length === 0 : !v)) {
      errors[name] = r.requiredMessage ?? `Please enter your ${r.label.toLowerCase()}.`
    } else if (v && r.email && !EMAIL_RE.test(v)) {
      errors[name] = 'Please enter a valid email address, like name@example.com.'
    } else if (v && r.phone && !PHONE_RE.test(v)) {
      errors[name] = 'Please enter a valid phone number, or leave it blank.'
    } else if (r.maxLength && v.length > r.maxLength) {
      errors[name] = `${r.label} must be ${r.maxLength} characters or fewer.`
    }
  }
  return errors
}

// Spam protection: a hidden "honeypot" field people never see, plus a minimum
// time on the form. Bots that fill every field or submit instantly are refused.
export const HONEYPOT_FIELD = '_gotcha'
export const MIN_FILL_MS = 3000

export class SubmitError extends Error {}

// POSTs the form to a form service. Resolves only when the service accepts it
// (2xx response); any other outcome throws a SubmitError with a plain message.
export async function submitForm(endpoint, values, { startedAt, honeypot }) {
  if (honeypot) throw new SubmitError('Your message could not be sent. Please email us instead.')
  if (Date.now() - startedAt < MIN_FILL_MS) {
    throw new SubmitError('That was quick! Please take a moment to review your details, then send again.')
  }

  const body = new FormData()
  for (const [k, v] of Object.entries(values)) {
    body.append(k, Array.isArray(v) ? v.join(', ') : String(v ?? '').trim())
  }

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 15000)
  let res
  try {
    res = await fetch(endpoint, { method: 'POST', body, headers: { Accept: 'application/json' }, signal: controller.signal })
  } catch {
    throw new SubmitError('We could not reach the server. Please check your connection and try again, or email us.')
  } finally {
    clearTimeout(timeout)
  }
  if (!res.ok) {
    throw new SubmitError('Your message was not accepted by our form service. Please try again later or email us.')
  }
  return true
}

export const queryParam = (name) => new URLSearchParams(window.location.search).get(name)
