import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { navLinks, org } from '@/data/program'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-brand-950 text-brand-300">
      <div className="container-page py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="grid size-10 place-items-center rounded-xl bg-accent-500 font-display text-sm font-bold text-brand-950"
              >
                SAF
              </span>
              <span className="font-display text-base font-bold text-white">
                {org.name}
              </span>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-brand-400">
              Raising a generation of skilled, principled young Africans through
              the {org.programme}.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {org.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${org.name} on ${s.label} (opens in a new tab)`}
                    className="inline-block rounded-full border border-white/15 px-4 py-1.5 text-xs font-medium text-brand-300 transition-colors hover:border-accent-400/60 hover:text-accent-400"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer">
            <h3 className="font-display text-sm font-semibold tracking-wide text-white">
              Programme
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-brand-400 transition-colors hover:text-accent-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  to="/apply"
                  className="text-brand-400 transition-colors hover:text-accent-400"
                >
                  Apply
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h3 className="font-display text-sm font-semibold tracking-wide text-white">
              Contact
            </h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-accent-500" />
                <a
                  href={`mailto:${org.email}`}
                  className="break-all text-brand-400 transition-colors hover:text-accent-400"
                >
                  {org.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-accent-500" />
                <a
                  href={`tel:${org.phone.replace(/\s/g, '')}`}
                  className="text-brand-400 transition-colors hover:text-accent-400"
                >
                  {org.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent-500" />
                <span className="text-brand-400">{org.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-brand-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {org.name}. All rights reserved.
          </p>
          <p>
            The programme is free for selected participants — we will never ask
            you to pay to apply.
          </p>
        </div>
      </div>
    </footer>
  )
}
