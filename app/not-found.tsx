import Link from 'next/link';
import { ArrowLeft, Film } from 'lucide-react';
import { siteData } from '@/content/site';

export default function NotFound() {
  return (
    <section className="relative bg-bg py-[clamp(5rem,12vw,9rem)]">
      <div
        className="hero-ambient pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-container px-5 sm:px-6 lg:px-8 text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-line bg-card text-brand-soft">
          <Film className="h-7 w-7" aria-hidden="true" />
        </div>
        <p className="mono-label text-brand-soft mb-3">
          {siteData.brandName} · Error 404
        </p>
        <h1 className="font-heading-tight font-bold text-text text-[clamp(2rem,5vw,3.4rem)] leading-tight">
          Page not found
        </h1>
        <p className="mt-4 text-base md:text-lg text-muted max-w-lg mx-auto">
          The route you requested does not exist. Navigate back to the homepage, projects gallery, or contact page.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link href="/" className="btn-primary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Home
          </Link>
          <Link href="/projects" className="btn-secondary">
            Projects
          </Link>
          <Link href="/contact" className="btn-secondary">
            Contact
          </Link>
        </div>
      </div>
    </section>
  );
}
