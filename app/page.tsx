import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Scissors, Users } from 'lucide-react';
import { siteData } from '@/content/site';
import { teamMembers } from '@/content/team';
import { projects } from '@/content/projects';
import { buildPageMetadata } from '@/lib/metadata';
import { Hero } from '@/components/Hero';
import { SectionHeading } from '@/components/SectionHeading';
import { ProjectCard } from '@/components/ProjectCard';
import { SkillCard } from '@/components/SkillCard';
import { ResumeCard } from '@/components/ResumeCard';
import { Badge } from '@/components/Badge';
import { Reveal } from '@/components/Reveal';

export const metadata = buildPageMetadata({
  path: '/',
  description: siteData.seo.description,
});

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <Hero />

      {/* 2. Projects Showcase */}
      <section className="relative bg-surface py-[clamp(4rem,8vw,7.5rem)] border-b border-line">
        <div
          className="section-ambient pointer-events-none absolute inset-0 -z-10"
          aria-hidden="true"
        />
        <div className="mx-auto max-w-container px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-12">
            <SectionHeading
              eyebrow="Portfolio"
              title="Video Editing Projects"
              description="Selected edits featuring explainer reels, storytelling cuts, podcast highlights, and music-synced montages."
            />
            <Link
              href="/projects"
              className="btn-secondary shrink-0 self-start md:self-auto"
            >
              View All Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            {projects.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.04}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Resume Section (actual PDF from project folder) */}
      <section className="bg-bg py-[clamp(3rem,6vw,5rem)] border-b border-line">
        <div className="mx-auto max-w-container px-5 sm:px-6 lg:px-8">
          <Reveal>
            <ResumeCard />
          </Reveal>
        </div>
      </section>

      {/* 4. Short About Introduction */}
      <section className="bg-surface py-[clamp(4rem,8vw,7rem)] border-b border-line">
        <div className="mx-auto max-w-container px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            <Reveal className="lg:col-span-7 space-y-5">
              <SectionHeading
                eyebrow="About"
                title="Two creators working together on every edit."
              />
              <p className="text-base md:text-lg text-muted leading-relaxed">
                {siteData.introFull}
              </p>
              <Link href="/about" className="btn-secondary inline-flex">
                More About NEFFEX EDITZ
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5">
              <div className="card-surface p-7 space-y-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-[12px] border border-line bg-purpleDeep/75 text-brand-soft">
                  <Scissors className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="mono-label text-brand-soft mb-2">
                    Confirmed Software
                  </p>
                  <h3 className="font-heading-tight text-2xl font-bold text-text">
                    {siteData.softwareConfirmed}
                  </h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">
                    {siteData.softwareNote}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. Confirmed Editing Skills */}
      <section className="bg-bg py-[clamp(4rem,8vw,7rem)] border-b border-line">
        <div className="mx-auto max-w-container px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-12">
            <SectionHeading
              eyebrow="Confirmed Skills"
              title="Editing & creative skills"
              description="Eight confirmed areas of focus across short-form, long-form, transitions, text, audio, storytelling, and commercial ads."
            />
            <Link
              href="/skills"
              className="btn-secondary shrink-0 self-start md:self-auto"
            >
              View All Skills
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {siteData.skills.map((skill, idx) => (
              <Reveal key={skill.id} delay={idx * 0.035}>
                <SkillCard skill={skill} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Team & Real Portraits */}
      <section className="bg-surface py-[clamp(4rem,8vw,7rem)] border-b border-line">
        <div className="mx-auto max-w-container px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-12">
            <SectionHeading
              eyebrow="The Team"
              title="Tushar & Ankit"
              description="Two video editors and creative team members, each with two years of editing experience using CapCut."
            />
            <Link
              href="/team"
              className="btn-secondary shrink-0 self-start md:self-auto"
            >
              Meet the Team
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            {teamMembers.map((member, idx) => (
              <Reveal key={member.id} delay={idx * 0.06}>
                <article className="card-surface p-6 sm:p-7 flex flex-col sm:flex-row gap-6 items-start">
                  <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-[14px] border border-brand-bright/40 bg-purpleDeep/70">
                    {member.photoSrc ? (
                      <Image
                        src={member.photoSrc}
                        alt={member.photoAlt}
                        fill
                        sizes="96px"
                        className="object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center font-heading-tight text-2xl font-bold text-text">
                        {member.initials}
                      </div>
                    )}
                  </div>
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-heading-tight text-xl font-semibold text-text">
                        {member.name}
                      </h3>
                      <Badge variant="brand">2 Years Exp.</Badge>
                    </div>
                    <p className="text-sm font-medium text-brand-soft">
                      {member.role}
                    </p>
                    <p className="text-sm text-muted">
                      {member.education} ({member.educationStatus})
                    </p>
                    <p className="text-sm text-muted">
                      Software: <span className="text-text">{member.software}</span>
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Freelance & Collaboration CTA */}
      <section className="bg-bg py-[clamp(4rem,8vw,7rem)]">
        <div className="mx-auto max-w-container px-5 sm:px-6 lg:px-8">
          <div className="card-surface p-8 sm:p-12 md:p-14 flex flex-col gap-6 md:flex-row md:items-center md:justify-between shadow-cinematic">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 mono-label text-brand-soft mb-3">
                <Users className="h-4 w-4" aria-hidden="true" />
                <span>{siteData.availability}</span>
              </div>
              <h2 className="font-heading-tight text-[clamp(1.75rem,3.4vw,2.5rem)] font-bold text-text leading-tight">
                Ready to collaborate with NEFFEX EDITZ?
              </h2>
              <p className="mt-3 text-base text-muted">
                Reach out via the contact form, shared email, phone, or WhatsApp to discuss your next video edit.
              </p>
            </div>
            <Link href="/contact" className="btn-primary shrink-0 self-start md:self-auto">
              Let&apos;s Collaborate
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
