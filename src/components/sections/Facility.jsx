import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { facility, org } from '@/data/program'
import { getIcon } from '@/lib/icons'
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/motion'
import Section, { SectionHeading } from '@/components/ui/Section'
import Reveal from '@/components/ui/Reveal'

export default function Facility() {
  return (
    <Section id="facility">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="The facility"
            title="A premium room changes how you show up."
            lead="Set in a prime, high-accessibility business hub, the SACI Holdings Office provides a world-class learning environment built for elite youth development."
          />

          <Reveal delay={0.1} className="mt-8">
            <div className="flex items-start gap-3 rounded-2xl border border-brand-900/10 bg-brand-50 p-6">
              <MapPin className="mt-0.5 size-5 shrink-0 text-accent-600" />
              <div>
                <p className="font-display text-sm font-semibold text-brand-950">
                  Venue
                </p>
                <p className="mt-1 text-sm leading-relaxed text-brand-600">
                  {org.venue}
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <motion.ul
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="space-y-5"
        >
          {facility.map((item) => {
            const Icon = getIcon(item.icon)
            return (
              <motion.li
                key={item.title}
                variants={fadeUp}
                className="flex gap-5 rounded-3xl border border-brand-900/8 bg-white p-7 transition-shadow duration-300 hover:shadow-xl hover:shadow-brand-900/5"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-accent-500/12 text-accent-700">
                  <Icon className="size-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-brand-950">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-600">
                    {item.body}
                  </p>
                </div>
              </motion.li>
            )
          })}
        </motion.ul>
      </div>
    </Section>
  )
}
