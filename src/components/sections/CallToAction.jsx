import { ArrowRight } from 'lucide-react'
import { keyFacts } from '@/data/program'
import Button from '@/components/ui/Button'
import Reveal from '@/components/ui/Reveal'

export default function CallToAction() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-page">
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-brand-900 px-8 py-16 text-center sm:px-16 sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <div className="absolute -top-24 -right-16 size-80 rounded-full bg-accent-500/25 blur-[100px]" />
            <div className="absolute -bottom-24 -left-16 size-80 rounded-full bg-brand-400/25 blur-[100px]" />
          </div>

          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-extrabold text-white sm:text-5xl">
              Give them the summer that sets the direction.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-brand-200">
              Registration takes a few minutes. Secure your child&rsquo;s place
              for {keyFacts.fee.replace(' per participant', '')} and receive
              instant email confirmation.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Button to="/register" size="lg">
                Register now
                <ArrowRight className="size-4" />
              </Button>
              <Button href="#faq" variant="ghostLight" size="lg">
                Read the FAQ
              </Button>
            </div>
            <p className="mt-8 text-sm text-brand-400">
              Sessions run {keyFacts.schedule} &middot; {keyFacts.venue}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
