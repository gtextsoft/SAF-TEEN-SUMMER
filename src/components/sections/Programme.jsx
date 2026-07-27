import { motion } from 'framer-motion'
import { keyFacts, org, stats } from '@/data/program'
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/motion'
import Section, { SectionHeading } from '@/components/ui/Section'
import Reveal from '@/components/ui/Reveal'

const details = [
  { label: 'Duration', value: keyFacts.duration },
  { label: 'Daily schedule', value: keyFacts.schedule },
  { label: 'Age range', value: keyFacts.ageRange },
  { label: 'Venue', value: keyFacts.venue },
  { label: 'Fee', value: keyFacts.fee },
  { label: 'Registration closes', value: keyFacts.applicationDeadline },
]

export default function Programme() {
  return (
    <Section id="programme">
      <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="The programme"
            title="Digital natives, primed to become creators."
            lead="In a digital-first world, teenagers are not just consumers of technology and media. This programme gives them the tools, the studio and the mentorship to start producing."
          />

          <Reveal delay={0.1} className="mt-8 space-y-4 text-brand-700">
            <p>
              Presented in partnership between the {org.name} and{' '}
              {org.partner}, the Summer Training Program is an intensive,
              high-impact capacity-building initiative built specifically for
              teenagers — not a watered-down adult course.
            </p>
            <p>
              The curriculum is weighted toward the skills the digital economy
              is actually paying for right now: media production, modern web
              development, artificial intelligence and the communication ability
              to sell all three.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <dl className="grid gap-px overflow-hidden rounded-3xl bg-brand-100 sm:grid-cols-2">
            {details.map((item) => (
              <div key={item.label} className="bg-white p-6">
                <dt className="text-xs font-semibold tracking-[0.15em] text-brand-400 uppercase">
                  {item.label}
                </dt>
                <dd className="mt-2 font-display text-base font-semibold text-brand-950">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      {/* Stats */}
      <motion.dl
        variants={staggerContainer(0.08)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="mt-20 grid gap-8 rounded-3xl bg-brand-950 p-10 sm:grid-cols-2 sm:p-12 lg:grid-cols-4"
      >
        {stats.map((stat) => (
          <motion.div key={stat.label} variants={fadeUp}>
            <dt className="sr-only">{stat.label}</dt>
            <dd>
              <span className="block font-display text-4xl font-extrabold text-accent-400 sm:text-5xl">
                {stat.value}
              </span>
              <span className="mt-2 block text-sm leading-snug text-brand-300">
                {stat.label}
              </span>
            </dd>
          </motion.div>
        ))}
      </motion.dl>
    </Section>
  )
}
