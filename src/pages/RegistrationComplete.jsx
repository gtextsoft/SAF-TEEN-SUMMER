import { useEffect, useState } from 'react'
import { CheckCircle2, Mail, Receipt } from 'lucide-react'
import { keyFacts, org } from '@/data/program'
import Button from '@/components/ui/Button'

/**
 * Thank-you page shown after the Paystack payment page redirects back.
 *
 * Note what this page deliberately does NOT claim: that payment succeeded.
 * With a hosted payment page there is no server-side verification, so the only
 * honest statement is "we have your details and we are confirming payment".
 *
 * Reached only if a redirect URL is configured on the Paystack payment page.
 * Without that, Paystack shows its own success screen and this is never seen —
 * which is fine, the Formspree submission already happened.
 */
export default function RegistrationComplete() {
  const [details, setDetails] = useState(null)

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem('saf:lastRegistration')
      if (raw) setDetails(JSON.parse(raw))
    } catch {
      // Private browsing or cleared storage — the page still works without it.
    }
  }, [])

  return (
    <div className="grid min-h-screen place-items-center bg-brand-50 px-5 pt-32 pb-24">
      <div className="w-full max-w-xl rounded-3xl border border-brand-900/10 bg-white p-8 text-center sm:p-12">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-green-100">
          <CheckCircle2 className="size-8 text-green-600" />
        </span>

        <h1 className="mt-6 text-2xl font-extrabold text-brand-950 sm:text-3xl">
          Registration received{details ? `, thank you` : ''}.
        </h1>

        <p className="mt-4 leading-relaxed text-brand-600">
          We have {details?.participantFirstName ? `${details.participantFirstName}'s` : 'your'}{' '}
          details, and Paystack has emailed your payment receipt. Our team will
          be in touch with joining instructions before the programme begins.
        </p>

        {details?.reference && (
          <div className="mt-8 rounded-2xl bg-brand-50 p-6">
            <p className="text-xs tracking-wide text-brand-500 uppercase">
              Your reference
            </p>
            <p className="mt-2 font-mono text-lg font-bold text-brand-950">
              {details.reference}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-brand-500">
              Quote this in any correspondence with us.
            </p>
          </div>
        )}

        <ul className="mt-8 space-y-4 text-left">
          <li className="flex items-start gap-3">
            <Receipt className="mt-0.5 size-4 shrink-0 text-accent-600" />
            <span className="text-sm leading-relaxed text-brand-600">
              <strong className="text-brand-900">Keep your Paystack receipt.</strong>{' '}
              It was emailed to you by Paystack and is your proof of payment.
            </span>
          </li>
          <li className="flex items-start gap-3">
            <Mail className="mt-0.5 size-4 shrink-0 text-accent-600" />
            <span className="text-sm leading-relaxed text-brand-600">
              <strong className="text-brand-900">Watch your inbox.</strong> Your
              payment confirmation arrives shortly; venue access and the full
              daily schedule follow before the start date. Sessions run{' '}
              {keyFacts.schedule} at {org.venue}.
            </span>
          </li>
        </ul>

        <p className="mt-8 text-sm text-brand-500">
          Didn&rsquo;t complete payment, or something looks wrong? Email us at{' '}
          <a
            href={`mailto:${org.email}`}
            className="font-medium text-accent-700 underline underline-offset-2"
          >
            {org.email}
          </a>
          .
        </p>

        <div className="mt-8">
          <Button to="/" variant="solid" size="lg">
            Back to the programme
          </Button>
        </div>
      </div>
    </div>
  )
}
