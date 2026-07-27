import { motion } from 'framer-motion'
import { ArrowRight, Clock, MapPin, Sparkles, Users } from 'lucide-react'
import { keyFacts, org } from '@/data/program'
import { fadeUp, staggerContainer } from '@/lib/motion'
import Button from '@/components/ui/Button'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-950 pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-32 size-[38rem] rounded-full bg-brand-600/25 blur-[120px]" />
        <div className="absolute -right-32 -bottom-48 size-[34rem] rounded-full bg-accent-600/20 blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.07),transparent_60%)]" />
      </div>

      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        animate="show"
        className="container-page relative"
      >
        <motion.div variants={fadeUp}>
          <span className="inline-flex items-center gap-2 rounded-full border border-accent-400/30 bg-accent-400/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-accent-300">
            <Sparkles className="size-3.5" />
            {org.name} &times; {org.partner}
          </span>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          className="mt-7 max-w-4xl text-4xl leading-[1.05] font-extrabold text-white sm:text-6xl lg:text-7xl"
        >
          Your teenager already lives online.{' '}
          <span className="bg-gradient-to-r from-accent-300 via-accent-400 to-accent-600 bg-clip-text text-transparent">
            Teach them to build there.
          </span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mt-7 max-w-2xl text-lg leading-relaxed text-brand-200 sm:text-xl"
        >
          A four-week summer intensive in video &amp; AI, content creation, web
          development and public speaking — for ages 13 to 19, in the heart of
          Ikoyi.
        </motion.p>

        <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-4">
          <Button to="/register" size="lg">
            Register your child
            <ArrowRight className="size-4" />
          </Button>
          <Button href="#curriculum" variant="ghostLight" size="lg">
            See the curriculum
          </Button>
        </motion.div>

        <motion.dl
          variants={fadeUp}
          className="mt-14 grid gap-5 border-t border-white/10 pt-8 text-sm sm:grid-cols-2 lg:grid-cols-4"
        >
          {[
            { icon: Clock, label: 'Schedule', value: keyFacts.schedule },
            { icon: Users, label: 'Eligibility', value: keyFacts.ageRange },
            { icon: MapPin, label: 'Venue', value: keyFacts.venue },
            { icon: Sparkles, label: 'Fee', value: keyFacts.fee },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-start gap-2.5">
              <Icon className="mt-0.5 size-4 shrink-0 text-accent-500" />
              <div>
                <dt className="text-xs tracking-wide text-brand-500 uppercase">
                  {label}
                </dt>
                <dd className="mt-0.5 font-medium text-brand-200">{value}</dd>
              </div>
            </div>
          ))}
        </motion.dl>
      </motion.div>
    </section>
  )
}
