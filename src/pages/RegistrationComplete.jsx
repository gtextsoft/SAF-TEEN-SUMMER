import { useState } from 'react'
import { Navigate, useSearchParams } from 'react-router-dom'
import { CheckCircle2, Mail, Receipt } from 'lucide-react'
import { keyFacts, org } from '@/data/program'
import Button from '@/components/ui/Button'

const STORAGE_KEY = 'saf:lastRegistration'

/**
 * Read the stash written by the registration form immediately before it hands
 * off to Paystack.
 *
 * Read synchronously in a lazy initialiser rather than in an effect, so an
 * uninvited visitor never sees a flash of the thank-you page before being
 * redirected away.
 */
function readStashedRegistration() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    // Private browsing, disabled storage, or corrupted JSON.
    return null
  }
}

/**
 * Thank-you page shown after the Paystack payment page redirects back.
 *
 * Not directly reachable: you must either have gone through the form in this
 * tab, or have arrived carrying Paystack's redirect parameters. Anyone else is
 * sent to the registration form.
 *
 * Note what this page deliberately does NOT claim: that payment succeeded.
 * With a hosted payment page there is no server-side verification, so the only
 * honest statement is "we have your details, Paystack has emailed the receipt".
 */
export default function RegistrationComplete() {
  const [params] = useSearchParams()
  const [details] = useState(readStashedRegistration)

  // Paystack appends one of these when it redirects back. It is not proof of
  // payment — only evidence the visitor came from checkout rather than typing
  // the URL. It covers the case where the stash is missing because the parent
  // paid in a different tab or cleared storage mid-flow.
  const fromPaystack = Boolean(params.get('reference') ?? params.get('trxref'))

  if (!details && !fromPaystack) {
    return <Navigate to="/register" replace />
  }

  return (
    <div className="grid min-h-screen place-items-center bg-brand-50 px-5 pt-32 pb-24">
      <div className="w-full max-w-xl rounded-3xl border border-brand-900/10 bg-white p-8 text-center sm:p-12">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-green-100">
          <CheckCircle2 className="size-8 text-green-600" />
        </span>

        <h1 className="mt-6 text-2xl font-extrabold text-brand-950 sm:text-3xl">
          Registration received{details ? ', thank you' : ''}.
        </h1>

        <p className="mt-4 leading-relaxed text-brand-600">
          We have{' '}
          {details?.participantFirstName
            ? `${details.participantFirstName}'s`
            : 'your'}{' '}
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
              <strong className="text-brand-900">
                Keep your Paystack receipt.
              </strong>{' '}
              It was emailed to you by Paystack and is your proof of payment.
            </span>
          </li>
          <li className="flex items-start gap-3">
            <Mail className="mt-0.5 size-4 shrink-0 text-accent-600" />
            <span className="text-sm leading-relaxed text-brand-600">
              <strong className="text-brand-900">Watch your inbox.</strong>{' '}
              Venue access and the full daily schedule follow before the start
              date. Sessions run {keyFacts.schedule} at {org.venue}.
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
