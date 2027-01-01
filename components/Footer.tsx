import Link from 'next/link';
import { siteData } from '@/content/site';
import { teamMembers } from '@/content/team';
import { Wordmark } from '@/components/Wordmark';

const FOOTER_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/skills', label: 'Skills' },
  { href: '/projects', label: 'Projects' },
  { href: '/team', label: 'Team' },
  { href: '/experience', label: 'Experience' },
  { href: '/contact', label: 'Contact' },
];

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-line bg-surface">
      <div className="mx-auto max-w-container px-5 sm:px-6 lg:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-flex min-h-[44px] items-center">
              <Wordmark />
            </Link>
            <p className="text-sm font-medium text-brand-soft">
              {siteData.tagline}
            </p>
            <p className="text-sm text-muted max-w-sm leading-relaxed">
              {siteData.introShort}
            </p>
            <a
              href={siteData.contact.emailHref}
              className="inline-flex min-h-[40px] items-center font-mono text-xs text-brand-soft hover:text-text transition-colors"
            >
              {siteData.contact.email}
            </a>
          </div>

          <div className="md:col-span-3">
            <h2 className="mono-label text-muted mb-4">Pages</h2>
            <ul className="space-y-1.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-[36px] items-center text-sm text-muted hover:text-text transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="mono-label text-muted mb-4">Direct Contact</h2>
            <ul className="space-y-2.5 text-sm text-muted">
              {teamMembers.map((member) => (
                <li key={member.id} className="flex flex-wrap items-center gap-2">
                  <span className="text-text font-medium">{member.name}:</span>
                  <a
                    href={member.phoneHref}
                    className="font-mono text-xs text-brand-soft hover:text-text transition-colors"
                  >
                    {member.phone}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href={siteData.contact.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[36px] items-center font-mono text-xs text-brand-soft hover:text-text transition-colors"
                >
                  Instagram: {siteData.contact.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-line flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs text-muted">
            © 2026 {siteData.brandName}. Tushar &amp; Ankit.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
            {siteData.availability}
          </p>
        </div>
      </div>
    </footer>
  );
}
