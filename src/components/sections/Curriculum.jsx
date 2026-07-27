import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { pillars } from '@/data/program'
import { getIcon } from '@/lib/icons'
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/motion'
import Section, { SectionHeading } from '@/components/ui/Section'

export default function Curriculum() {
  return (
    <Section id="curriculum" className="bg-brand-950">
      <SectionHeading
        eyebrow="Curriculum"
        title="The ultimate youth digital skill combo."
        lead="Four core pillars, taught in sequence over four weeks. Each one is foundational, practical and immediately usable."
        tone="light"
      />

      <motion.ol
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="relative mt-16 space-y-5"
      >
        {/* Timeline rail */}
        <span
          aria-hidden="true"
          className="absolute top-4 bottom-4 left-6 hidden w-px bg-gradient-to-b from-accent-500/60 via-white/15 to-transparent lg:block"
        />

        {pillars.map((pillar, i) => {
          const Icon = getIcon(pillar.icon)
          return (
            <motion.li
              key={pillar.id}
              variants={fadeUp}
              className="relative rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-sm transition-colors duration-300 hover:border-accent-400/30 hover:bg-white/[0.06] lg:pl-24"
            >
              <span
                aria-hidden="true"
                className="absolute top-9 left-[1.15rem] hidden size-3 rounded-full bg-accent-500 ring-4 ring-brand-950 lg:block"
              />

              <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
                <span className="grid size-10 place-items-center rounded-2xl bg-accent-500/15 text-accent-400 lg:hidden">
                  <Icon className="size-5" />
                </span>
                <span className="font-display text-xs font-bold tracking-[0.2em] text-accent-500 uppercase">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                  {pillar.title}
                </h3>
              </div>

              <p className="mt-3 max-w-2xl text-brand-300">{pillar.summary}</p>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {pillar.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent-500/15 text-accent-400"
                    >
                      <Check className="size-3" />
                    </span>
                    <span className="text-sm leading-relaxed text-brand-300">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.li>
          )
        })}
      </motion.ol>
    </Section>
  )
}
