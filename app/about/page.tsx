import Link from 'next/link';
import { ArrowRight, Scissors, Users } from 'lucide-react';
import { siteData } from '@/content/site';
import { teamMembers } from '@/content/team';
import { buildPageMetadata } from '@/lib/metadata';
import { SectionHeading } from '@/components/SectionHeading';
import { ResumeCard } from '@/components/ResumeCard';
import { Reveal } from '@/components/Reveal';

export const metadata = buildPageMetadata({
  title: 'About',
  description:
    'Learn about NEFFEX EDITZ — Tushar and Ankit, a two-member creative video editing team using CapCut.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <div className="bg-bg">
      <section className="relative py-[clamp(4rem,8vw,7rem)] border-b border-line">
        <div
          className="section-ambient pointer-events-none absolute inset-0 -z-10"
          aria-hidden="true"
        />
        <div className="mx-auto max-w-container px-5 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <SectionHeading
              as="h1"
              eyebrow="About"
              title={siteData.brandName}
              description={siteData.tagline}
              className="mb-8"
            />

            <p className="text-base md:text-lg text-muted leading-relaxed">
              {siteData.introFull}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/projects" className="btn-primary">
                Explore Our Work
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/team" className="btn-secondary">
                Meet Tushar &amp; Ankit
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-[clamp(3.5rem,7vw,5.5rem)] border-b border-line">
        <div className="mx-auto max-w-container px-5 sm:px-6 lg:px-8">
          <Reveal>
            <ResumeCard />
          </Reveal>
        </div>
      </section>

      <section className="bg-bg py-[clamp(4rem,8vw,6.5rem)] border-b border-line">
        <div className="mx-auto max-w-container px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            <Reveal>
              <div className="card-surface p-7 md:p-8 h-full space-y-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-[12px] border border-line bg-purpleDeep/70 text-brand-soft">
                  <Users className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="font-heading-tight text-2xl font-semibold text-text">
                  Collaborative Approach
                </h2>
                <p className="text-sm md:text-base text-muted leading-relaxed">
                  {siteData.collaborationNote}
                </p>
                <ul className="pt-2 space-y-2 text-sm text-muted">
                  {teamMembers.map((m) => (
                    <li key={m.id}>
                      <span className="text-text font-medium">{m.name}</span> —{' '}
                      {m.experience} ({m.education} · {m.educationStatus})
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.07}>
              <div className="card-surface p-7 md:p-8 h-full space-y-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-[12px] border border-line bg-purpleDeep/70 text-brand-soft">
                  <Scissors className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="font-heading-tight text-2xl font-semibold text-text">
                  Tools &amp; Focus
                </h2>
                <p className="text-sm md:text-base text-muted leading-relaxed">
                  {siteData.softwareNote}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <span className="chip chip-active">{siteData.softwareConfirmed}</span>
                  {siteData.skills.map((skill) => (
                    <span key={skill.id} className="chip">
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-surface py-[clamp(4rem,8vw,6.5rem)]">
        <div className="mx-auto max-w-container px-5 sm:px-6 lg:px-8">
          <div className="card-surface p-8 md:p-10">
            <p className="mono-label text-brand-soft mb-2">Creative Direction</p>
            <h2 className="font-heading-tight text-2xl md:text-3xl font-semibold text-text mb-3">
              Clear pacing, thoughtful transitions, and story-first editing.
            </h2>
            <p className="text-sm md:text-base text-muted max-w-2xl leading-relaxed">
              Every project brings together pacing, transitions and effects, text animation, sound effects, subtitles and captions, and storytelling—without claiming unverified tools or fabricated history.
            </p>
            <div className="mt-6">
              <Link href="/contact" className="btn-primary">
                Start a Collaboration
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
