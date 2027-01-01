'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { siteData } from '@/content/site';
import { cn } from '@/lib/helpers';
import { Wordmark } from '@/components/Wordmark';

const NAV_ITEMS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/skills', label: 'Skills' },
  { href: '/projects', label: 'Projects' },
  { href: '/team', label: 'Team' },
  { href: '/experience', label: 'Experience' },
  { href: '/contact', label: 'Contact' },
];

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-colors duration-200',
        scrolled
          ? 'bg-bg/85 backdrop-blur-md border-b border-line'
          : 'bg-transparent border-b border-transparent',
      )}
    >
      <div className="mx-auto flex h-20 max-w-container items-center justify-between px-5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center"
          aria-label={`${siteData.brandName} home`}
        >
          <Wordmark />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden min-[960px]:flex items-center gap-6"
        >
          <ul className="flex items-center gap-5">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'relative inline-flex items-center py-2 text-sm font-medium transition-colors',
                      active ? 'text-text' : 'text-muted hover:text-text',
                    )}
                  >
                    {item.label}
                    {active && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                        className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-brand-bright"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link href="/contact" className="btn-primary !min-h-[44px] !px-5 text-sm">
            Let&apos;s Collaborate
          </Link>
        </nav>

        <button
          type="button"
          className="min-[960px]:hidden inline-flex h-11 w-11 items-center justify-center rounded-[12px] border border-line bg-card/85 text-text"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="mobile-nav-drawer"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="min-[960px]:hidden fixed inset-0 top-20 z-50 flex flex-col bg-bg/98 backdrop-blur-lg border-t border-line px-6 py-8 overflow-y-auto"
          >
            <nav aria-label="Mobile navigation links" className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    onClick={() => setOpen(false)}
                    className={cn(
                      'flex min-h-[48px] items-center justify-between rounded-[12px] px-4 text-lg font-medium border transition-colors',
                      active
                        ? 'border-brand-bright/60 bg-card text-text'
                        : 'border-transparent text-muted hover:text-text hover:bg-card/60',
                    )}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span
                        className="h-2 w-2 rounded-full bg-brand-bright"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-8 pt-6 border-t border-line space-y-4">
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="btn-primary w-full"
              >
                Let&apos;s Collaborate
              </Link>
              <p className="mono-label text-muted text-center">
                {siteData.tagline}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
