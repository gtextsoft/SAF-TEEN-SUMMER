import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

const variants = {
  primary:
    'bg-accent-500 text-brand-950 hover:bg-accent-400 shadow-lg shadow-accent-500/25 hover:shadow-accent-400/35',
  solid:
    'bg-brand-900 text-white hover:bg-brand-800 shadow-lg shadow-brand-900/20',
  outline:
    'border border-brand-900/20 text-brand-900 hover:border-brand-900/40 hover:bg-brand-50',
  ghostLight:
    'border border-white/25 text-white hover:border-white/50 hover:bg-white/10',
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
}

/**
 * One button, three renderings: a react-router `<Link>` for internal routes,
 * an `<a>` for hashes / external URLs, or a plain `<button>`.
 */
export default function Button({
  as,
  to,
  href,
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-full font-semibold',
    'transition-all duration-300 ease-[var(--ease-out-expo)]',
    'hover:-translate-y-0.5 active:translate-y-0',
    'disabled:pointer-events-none disabled:opacity-50',
    variants[variant],
    sizes[size],
    className,
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    const external = href.startsWith('http')
    return (
      <a
        href={href}
        className={classes}
        {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
        {...props}
      >
        {children}
      </a>
    )
  }

  const Tag = as || 'button'
  return (
    <Tag className={classes} {...props}>
      {children}
    </Tag>
  )
}
