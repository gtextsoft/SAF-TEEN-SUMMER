import { FORMSPREE_ENDPOINT } from '@/config/integrations'
import { formatNaira, FEE_NGN } from '@shared/registration'

/**
 * Short human-quotable code so a parent and the Foundation can refer to the
 * same registration. Generated in the browser, so treat it as a convenience
 * label — not a guarantee of uniqueness.
 */
export function generateReference() {
  const stamp = new Date().toISOString().slice(2, 10).replaceAll('-', '')
  const random = Math.random().toString(36).slice(2, 6).toUpperCase()
  return `SAF-${stamp}-${random}`
}

/**
 * Formspree turns field names into labels in the notification email, so the
 * keys here are written to be read by a human, not parsed by code.
 */
function toFormspreePayload(value, reference) {
  return {
    // `email` sets the Reply-To, so hitting reply goes to the guardian.
    email: value.guardianEmail,
    _subject: `Summer Programme registration — ${value.participantFirstName} ${value.participantLastName} (${reference})`,

    'Registration reference': reference,

    'Participant name': `${value.participantFirstName} ${value.participantLastName}`,
    'Participant age': value.participantAge,
    'Participant gender': value.participantGender,
    'Participant email': value.participantEmail || '—',
    School: value.school || '—',

    'Parent/guardian name': value.guardianName,
    'Parent/guardian email': value.guardianEmail,
    'Parent/guardian phone': value.guardianPhone,

    'Primary track': value.track,
    'Heard about us via': value.heardAbout || '—',
    'Prior experience': value.experience || '—',
    'Medical / accessibility notes': value.medicalNotes || '—',

    'Guardian consent given': value.consent ? 'Yes' : 'No',
    'Fee due': formatNaira(FEE_NGN),
    'Payment status': 'Redirected to Paystack — confirm in dashboard',
    'Submitted at': new Date().toLocaleString('en-NG'),
  }
}

/**
 * Send the registration to Formspree.
 * @returns {Promise<{reference: string}>}
 * @throws {Error} with `.fieldErrors` when Formspree rejects specific fields
 */
export async function submitRegistration(value) {
  const reference = generateReference()

  let res
  try {
    res = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // Without this Formspree replies with an HTML page instead of JSON.
        Accept: 'application/json',
      },
      body: JSON.stringify(toFormspreePayload(value, reference)),
    })
  } catch {
    throw new Error(
      'We could not reach the registration service. Check your internet connection and try again.',
    )
  }

  const body = await res.json().catch(() => null)

  if (!res.ok) {
    const errors = body?.errors ?? []

    // Formspree reports per-field problems as {field, message}.
    const fieldErrors = {}
    for (const e of errors) {
      if (e.field) fieldErrors[e.field] = e.message
    }

    const err = new Error(
      errors.map((e) => e.message).filter(Boolean).join(' ') ||
        'We could not submit your registration. Please try again in a moment.',
    )
    if (Object.keys(fieldErrors).length) err.fieldErrors = fieldErrors
    throw err
  }

  return { reference }
}
