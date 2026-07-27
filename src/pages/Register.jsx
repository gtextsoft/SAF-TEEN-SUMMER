import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Clock, Loader2, Lock, MapPin, ShieldCheck } from 'lucide-react'
import {
  emptyRegistration,
  formatNaira,
  FEE_NGN,
  HEARD_ABOUT_OPTIONS,
  TRACK_OPTIONS,
  validateRegistration,
} from '@shared/registration'
import { submitRegistration } from '@/lib/formspree'
import { buildPaymentUrl } from '@/config/integrations'
import { keyFacts, org } from '@/data/program'
import { fadeUp, staggerContainer } from '@/lib/motion'
import Field from '@/components/ui/Field'
import Button from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Section'

const selectPlaceholder = { value: '', label: 'Select…', disabled: true }

const asOptions = (list) => [
  selectPlaceholder,
  ...list.map((v) => ({ value: v, label: v })),
]

function Fieldset({ step, title, description, children }) {
  return (
    <motion.fieldset variants={fadeUp} className="border-0 p-0">
      <legend className="mb-6 w-full">
        <span className="font-display text-xs font-bold tracking-[0.2em] text-accent-700 uppercase">
          Step {step}
        </span>
        <span className="mt-2 block font-display text-xl font-bold text-brand-950">
          {title}
        </span>
        {description && (
          <span className="mt-1.5 block text-sm text-brand-500">
            {description}
          </span>
        )}
      </legend>
      <div className="grid gap-5 sm:grid-cols-2">{children}</div>
    </motion.fieldset>
  )
}

export default function Register() {
  const [form, setForm] = useState(emptyRegistration)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState(null)

  const update = (name, value) => {
    setForm((f) => ({ ...f, [name]: value }))
    // Clear a field's error as soon as the user starts fixing it.
    setErrors((e) => (e[name] ? { ...e, [name]: undefined } : e))
  }

  const onChange = (e) => {
    const { name, type, value, checked } = e.target
    update(name, type === 'checkbox' ? checked : value)
  }

  async function onSubmit(e) {
    e.preventDefault()
    setFormError(null)

    const { valid, errors: nextErrors, value } = validateRegistration(form)
    if (!valid) {
      setErrors(nextErrors)
      // Send focus to the first problem so the fix is obvious.
      const first = document.querySelector('[aria-invalid="true"]')
      first?.focus({ preventScroll: true })
      first?.scrollIntoView({ block: 'center', behavior: 'smooth' })
      return
    }

    setSubmitting(true)
    try {
      // 1. Record the registration details.
      const { reference } = await submitRegistration(value)

      // 2. Stash what the thank-you page needs — we are about to leave the app
      //    entirely for Paystack, so component state will not survive.
      sessionStorage.setItem(
        'saf:lastRegistration',
        JSON.stringify({
          reference,
          participantFirstName: value.participantFirstName,
          guardianEmail: value.guardianEmail,
        }),
      )

      // 3. Hand off to the Paystack payment page.
      const [guardianFirst, ...guardianRest] = value.guardianName.split(' ')
      window.location.href = buildPaymentUrl({
        email: value.guardianEmail,
        firstName: guardianFirst,
        lastName: guardianRest.join(' '),
      })
    } catch (err) {
      if (err.fieldErrors) setErrors(err.fieldErrors)
      setFormError(err.message)
      setSubmitting(false)
    }
  }

  return (
    <div className="bg-brand-50 pt-32 pb-24 sm:pt-40">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          {/* Summary rail */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>Registration</Eyebrow>
            <h1 className="mt-4 text-3xl font-extrabold text-brand-950 sm:text-4xl">
              Secure a place in the summer cohort.
            </h1>
            <p className="mt-5 leading-relaxed text-brand-600">
              Complete the form, pay securely, and a confirmation email lands in
              your inbox straight away.
            </p>

            <dl className="mt-8 space-y-4 rounded-3xl border border-brand-900/10 bg-white p-6">
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-accent-600" />
                <div>
                  <dt className="text-xs tracking-wide text-brand-400 uppercase">
                    Schedule
                  </dt>
                  <dd className="mt-0.5 text-sm font-medium text-brand-900">
                    {keyFacts.duration} &middot; {keyFacts.schedule}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent-600" />
                <div>
                  <dt className="text-xs tracking-wide text-brand-400 uppercase">
                    Venue
                  </dt>
                  <dd className="mt-0.5 text-sm font-medium text-brand-900">
                    {org.venue}
                  </dd>
                </div>
              </div>
              <div className="flex items-start justify-between gap-3 border-t border-brand-900/10 pt-4">
                <dt className="text-sm font-medium text-brand-600">
                  Programme fee
                </dt>
                <dd className="font-display text-xl font-bold text-brand-950">
                  {formatNaira(FEE_NGN)}
                </dd>
              </div>
            </dl>

            <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-brand-500">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-accent-600" />
              Payment is processed by a PCI-DSS compliant gateway. Card details
              never touch our servers.
            </p>
          </aside>

          {/* Form */}
          <motion.form
            noValidate
            onSubmit={onSubmit}
            variants={staggerContainer(0.06)}
            initial="hidden"
            animate="show"
            className="space-y-12 rounded-3xl border border-brand-900/10 bg-white p-7 sm:p-10"
          >
            <Fieldset
              step="1"
              title="Participant details"
              description="The young person attending the programme."
            >
              <Field
                label="First name"
                name="participantFirstName"
                required
                autoComplete="given-name"
                value={form.participantFirstName}
                onChange={onChange}
                error={errors.participantFirstName}
              />
              <Field
                label="Last name"
                name="participantLastName"
                required
                autoComplete="family-name"
                value={form.participantLastName}
                onChange={onChange}
                error={errors.participantLastName}
              />
              <Field
                label="Age"
                name="participantAge"
                type="number"
                inputMode="numeric"
                min={13}
                max={19}
                required
                hint="This programme is for ages 13 to 19."
                value={form.participantAge}
                onChange={onChange}
                error={errors.participantAge}
              />
              <Field
                label="Gender"
                name="participantGender"
                as="select"
                required
                value={form.participantGender}
                onChange={onChange}
                error={errors.participantGender}
                options={asOptions(['Female', 'Male', 'Prefer not to say'])}
              />
              <Field
                label="Participant email"
                name="participantEmail"
                type="email"
                autoComplete="email"
                hint="Optional — for the participant's own account access."
                value={form.participantEmail}
                onChange={onChange}
                error={errors.participantEmail}
              />
              <Field
                label="School"
                name="school"
                autoComplete="organization"
                hint="Optional."
                value={form.school}
                onChange={onChange}
                error={errors.school}
              />
            </Fieldset>

            <Fieldset
              step="2"
              title="Parent or guardian"
              description="Confirmation and all programme updates go to this address."
            >
              <Field
                label="Full name"
                name="guardianName"
                required
                autoComplete="name"
                className="sm:col-span-2"
                value={form.guardianName}
                onChange={onChange}
                error={errors.guardianName}
              />
              <Field
                label="Email address"
                name="guardianEmail"
                type="email"
                required
                autoComplete="email"
                value={form.guardianEmail}
                onChange={onChange}
                error={errors.guardianEmail}
              />
              <Field
                label="Phone number"
                name="guardianPhone"
                type="tel"
                required
                autoComplete="tel"
                placeholder="+234 800 000 0000"
                value={form.guardianPhone}
                onChange={onChange}
                error={errors.guardianPhone}
              />
            </Fieldset>

            <Fieldset
              step="3"
              title="Programme preferences"
              description="All four pillars are taught to every participant — this tells us where to focus their project work."
            >
              <Field
                label="Primary track of interest"
                name="track"
                as="select"
                required
                className="sm:col-span-2"
                value={form.track}
                onChange={onChange}
                error={errors.track}
                options={asOptions(TRACK_OPTIONS)}
              />
              <Field
                label="How did you hear about us?"
                name="heardAbout"
                as="select"
                className="sm:col-span-2"
                value={form.heardAbout}
                onChange={onChange}
                error={errors.heardAbout}
                options={asOptions(HEARD_ABOUT_OPTIONS)}
              />
              <Field
                label="Any prior experience?"
                name="experience"
                as="textarea"
                className="sm:col-span-2"
                hint="Optional. Editing, coding, design — anything they have already tried."
                value={form.experience}
                onChange={onChange}
                error={errors.experience}
              />
              <Field
                label="Medical conditions or accessibility needs"
                name="medicalNotes"
                as="textarea"
                className="sm:col-span-2"
                hint="Optional, and kept confidential — shared only with facilitators who need it."
                value={form.medicalNotes}
                onChange={onChange}
                error={errors.medicalNotes}
              />
            </Fieldset>

            {/* Consent + submit */}
            <motion.div variants={fadeUp} className="space-y-6">
              <label className="flex cursor-pointer items-start gap-3 rounded-2xl bg-brand-50 p-5">
                <input
                  type="checkbox"
                  name="consent"
                  checked={form.consent}
                  onChange={onChange}
                  aria-invalid={errors.consent ? true : undefined}
                  className="mt-0.5 size-4 shrink-0 rounded border-brand-900/25 text-accent-600 focus:ring-accent-500"
                />
                <span className="text-sm leading-relaxed text-brand-700">
                  I confirm I am the parent or legal guardian of the participant
                  named above, the details provided are accurate, and I consent
                  to their participation in the {org.programme}.
                </span>
              </label>
              {errors.consent && (
                <p role="alert" className="-mt-3 text-xs font-medium text-red-600">
                  {errors.consent}
                </p>
              )}

              {formError && (
                <div
                  role="alert"
                  className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                >
                  {formError}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-5 border-t border-brand-900/10 pt-6">
                <Button as="button" type="submit" size="lg" disabled={submitting}>
                  {submitting ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      Redirecting to payment…
                    </>
                  ) : (
                    <>
                      Pay {formatNaira(FEE_NGN)} &amp; register
                      <ArrowRight className="size-4" />
                    </>
                  )}
                </Button>
                <span className="flex items-center gap-1.5 text-xs text-brand-500">
                  <Lock className="size-3.5" />
                  Secured payment
                </span>
              </div>
            </motion.div>
          </motion.form>
        </div>
      </div>
    </div>
  )
}
