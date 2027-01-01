'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Film, Users } from 'lucide-react';
import { siteData } from '@/content/site';
import { splitTitleAccent } from '@/lib/helpers';

export function Hero() {
  const parts = splitTitleAccent(siteData.heroHeadline, siteData.heroAccentWord);

  return (
    <section className="relative overflow-hidden border-b border-line">
      <div
        className="hero-ambient pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-container px-5 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-32">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="inline-flex items-center gap-2.5 rounded-full border border-line bg-card/85 px-4 py-2 mb-7"
          >
            <span
              className="h-2 w-2 rounded-full bg-brand-bright shrink-0"
              aria-hidden="true"
            />
            <span className="mono-label text-brand-soft">
              {siteData.brandName} · {siteData.tagline}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut', delay: 0.05 }}
            className="font-heading-tight font-bold text-text text-[clamp(2.5rem,6vw,4.7rem)] leading-[1.04]"
          >
            {parts.before}
            {parts.accent && (
              <span className="accent-gradient-text">{parts.accent}</span>
            )}
            {parts.after}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut', delay: 0.1 }}
            className="mt-6 text-base md:text-lg text-muted max-w-2xl leading-relaxed"
          >
            {siteData.introShort}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut', delay: 0.15 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link href="/projects" className="btn-primary">
              Explore Our Work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/contact" className="btn-secondary">
              Let&apos;s Collaborate
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut', delay: 0.2 }}
            className="mt-12 pt-7 border-t border-line grid grid-cols-1 gap-4 sm:grid-cols-3"
          >
            <div className="flex items-center gap-3 text-sm text-muted">
              <Users className="h-4 w-4 text-brand-soft shrink-0" aria-hidden="true" />
              <span>2 Creators: Tushar &amp; Ankit</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-muted">
              <Film className="h-4 w-4 text-brand-soft shrink-0" aria-hidden="true" />
              <span>2 years editing experience each</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-muted">
              <span
                className="h-2 w-2 rounded-full bg-brand-bright shrink-0"
                aria-hidden="true"
              />
              <span>Editing software: {siteData.softwareConfirmed}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
