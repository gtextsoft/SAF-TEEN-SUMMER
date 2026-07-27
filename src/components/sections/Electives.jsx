import { motion } from 'framer-motion'
import { electives } from '@/data/program'
import { getIcon } from '@/lib/icons'
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/motion'
import Section, { SectionHeading } from '@/components/ui/Section'

export default function Electives() {
  return (
    <Section id="electives" className="bg-brand-50">
      <SectionHeading
        eyebrow="Also included"
        title="The extras teenagers actually ask for."
        lead="Four additional tracks woven through the four weeks — chosen because this is what young people genuinely want to spend a summer learning."
        align="center"
      />

      <motion.ul
        variants={staggerContainer(0.07)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="mt-16 grid gap-6 sm:grid-cols-2"
      >
        {electives.map((item) => {
          const Icon = getIcon(item.icon)
          return (
            <motion.li
              key={item.title}
              variants={fadeUp}
              className="group relative overflow-hidden rounded-3xl border border-brand-900/8 bg-white p-8 transition-all duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1.5 hover:border-accent-400/40 hover:shadow-2xl hover:shadow-brand-900/8"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-accent-400 to-accent-600 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
              />
              <span className="grid size-12 place-items-center rounded-2xl bg-brand-950 text-accent-400 transition-colors duration-300 group-hover:bg-accent-500 group-hover:text-brand-950">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-6 font-display text-lg font-bold text-brand-950">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-brand-600">
                {item.body}
              </p>
            </motion.li>
          )
        })}
      </motion.ul>
    </Section>
  )
}
