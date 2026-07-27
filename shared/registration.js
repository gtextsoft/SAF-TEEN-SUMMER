/**
 * Registration field definitions and validation for the registration form.
 *
 * Kept out of the components so the rules are readable in one place and the
 * same `validateRegistration` call guards both the live submit and any future
 * server-side check.
 */

/**
 * Programme fee in Naira, for display only.
 * The amount actually charged is configured on the Paystack payment page —
 * see the note in src/config/integrations.js.
 */
export const FEE_NGN = 200000

export const MIN_AGE = 13
export const MAX_AGE = 19

export const TRACK_OPTIONS = [
  'Video Editing & AI Video Creation',
  'Social Media Management & Content Creation',
  'Web Development & Artificial Intelligence',
  'Public Speaking & Executive Communication',
  'Undecided — help me choose',
]

export const HEARD_ABOUT_OPTIONS = [
  'Instagram',
  'X (Twitter)',
  'LinkedIn',
  'WhatsApp',
  'Referred by a friend or family member',
  'Church or school',
  'Other',
]

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
// Nigerian and international formats: +234..., 0803..., with spaces/dashes.
const PHONE_RE = /^\+?[\d\s()-]{7,20}$/

export const emptyRegistration = {
  participantFirstName: '',
  participantLastName: '',
  participantAge: '',
  participantGender: '',
  participantEmail: '',
  guardianName: '',
  guardianEmail: '',
  guardianPhone: '',
  school: '',
  track: '',
  heardAbout: '',
  experience: '',
  medicalNotes: '',
  consent: false,
}

function isBlank(v) {
  return typeof v !== 'string' || v.trim() === ''
}

/**
 * Validate a registration payload.
 * @returns {{valid: boolean, errors: Record<string,string>, value: object}}
 *   `value` is the trimmed, coerced payload — use it rather than the input.
 */
export function validateRegistration(input = {}) {
  const errors = {}
  const str = (k) => (typeof input[k] === 'string' ? input[k].trim() : '')

  const value = {
    participantFirstName: str('participantFirstName'),
    participantLastName: str('participantLastName'),
    participantAge: Number.parseInt(input.participantAge, 10),
    participantGender: str('participantGender'),
    participantEmail: str('participantEmail').toLowerCase(),
    guardianName: str('guardianName'),
    guardianEmail: str('guardianEmail').toLowerCase(),
    guardianPhone: str('guardianPhone'),
    school: str('school'),
    track: str('track'),
    heardAbout: str('heardAbout'),
    experience: str('experience'),
    medicalNotes: str('medicalNotes'),
    consent: input.consent === true || input.consent === 'true',
  }

  if (isBlank(value.participantFirstName)) {
    errors.participantFirstName = "Enter the participant's first name."
  }
  if (isBlank(value.participantLastName)) {
    errors.participantLastName = "Enter the participant's last name."
  }

  if (!Number.isInteger(value.participantAge)) {
    errors.participantAge = 'Enter an age.'
  } else if (value.participantAge < MIN_AGE || value.participantAge > MAX_AGE) {
    errors.participantAge = `This programme is for ages ${MIN_AGE} to ${MAX_AGE}.`
  }

  if (isBlank(value.participantGender)) {
    errors.participantGender = 'Select an option.'
  }

  // Optional — teenagers may not have their own address.
  if (value.participantEmail && !EMAIL_RE.test(value.participantEmail)) {
    errors.participantEmail = 'Enter a valid email address.'
  }

  if (isBlank(value.guardianName)) {
    errors.guardianName = "Enter the parent or guardian's full name."
  }

  if (isBlank(value.guardianEmail)) {
    errors.guardianEmail = 'Enter an email address — the confirmation goes here.'
  } else if (!EMAIL_RE.test(value.guardianEmail)) {
    errors.guardianEmail = 'Enter a valid email address.'
  }

  if (isBlank(value.guardianPhone)) {
    errors.guardianPhone = 'Enter a phone number.'
  } else if (!PHONE_RE.test(value.guardianPhone)) {
    errors.guardianPhone = 'Enter a valid phone number.'
  }

  if (isBlank(value.track)) {
    errors.track = 'Choose a primary track.'
  } else if (!TRACK_OPTIONS.includes(value.track)) {
    errors.track = 'Choose one of the listed tracks.'
  }

  if (value.heardAbout && !HEARD_ABOUT_OPTIONS.includes(value.heardAbout)) {
    errors.heardAbout = 'Choose one of the listed options.'
  }

  if (value.experience.length > 1000) {
    errors.experience = 'Please keep this under 1000 characters.'
  }
  if (value.medicalNotes.length > 1000) {
    errors.medicalNotes = 'Please keep this under 1000 characters.'
  }

  if (!value.consent) {
    errors.consent = 'You must confirm you are the parent or guardian.'
  }

  return { valid: Object.keys(errors).length === 0, errors, value }
}

/** Format kobo/naira consistently across emails and UI. */
export function formatNaira(amount) {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(amount)
}
