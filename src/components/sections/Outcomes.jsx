import { motion } from 'framer-motion'
import { outcomes } from '@/data/program'
import { getIcon } from '@/lib/icons'
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/motion'
import Section, { SectionHeading } from '@/components/ui/Section'

export default function Outcomes() {
  return (
    <Section id="outcomes" className="bg-brand-50">
      <SectionHeading
        eyebrow="What they leave with"
        title="Four weeks in. Something to show for it."
        lead="The point is what your teenager can do on the Monday after the programme ends."
        align="center"
      />

      <motion.ul
        variants={staggerContainer(0.08)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="mt-16 grid gap-6 sm:grid-cols-2"
      >
        {outcomes.map((item) => {
          const Icon = getIcon(item.icon)
          return (
            <motion.li
              key={item.title}
              variants={fadeUp}
              className="flex gap-5 rounded-3xl bg-white p-8 shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-brand-900/5"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-950 text-accent-400">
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
    </Section>
  )
}
