import { cn } from '@/lib/utils'
import Reveal from './Reveal'

/** Small uppercase label that sits above a section heading. */
export function Eyebrow({ children, tone = 'dark', className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase',
        tone === 'dark' ? 'text-accent-700' : 'text-accent-400',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'h-px w-6',
          tone === 'dark' ? 'bg-accent-600/60' : 'bg-accent-400/60',
        )}
      />
      {children}
    </span>
  )
}

/** Eyebrow + title + optional lead paragraph, revealed together. */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  tone = 'dark',
  align = 'left',
  className,
}) {
  return (
    <Reveal
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
      <h2
        className={cn(
          'mt-4 text-3xl font-bold sm:text-4xl lg:text-5xl',
          tone === 'dark' ? 'text-brand-950' : 'text-white',
        )}
      >
        {title}
      </h2>
      {lead && (
        <p
          className={cn(
            'mt-5 text-lg leading-relaxed',
            tone === 'dark' ? 'text-brand-700' : 'text-brand-200',
          )}
        >
          {lead}
        </p>
      )}
    </Reveal>
  )
}

/** Vertical rhythm wrapper. Every page section should use this. */
export default function Section({ id, className, children, ...props }) {
  return (
    <section
      id={id}
      className={cn('scroll-mt-24 py-20 sm:py-28', className)}
      {...props}
    >
      <div className="container-page">{children}</div>
    </section>
  )
}
