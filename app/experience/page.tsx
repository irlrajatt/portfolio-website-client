import { GraduationCap, Scissors, Users } from 'lucide-react';
import { siteData } from '@/content/site';
import { teamMembers } from '@/content/team';
import { buildPageMetadata } from '@/lib/metadata';
import { SectionHeading } from '@/components/SectionHeading';
import { ResumeCard } from '@/components/ResumeCard';
import { Reveal } from '@/components/Reveal';

export const metadata = buildPageMetadata({
  title: 'Education & Experience',
  description:
    'Verified education (B.Com, DU SOL — currently pursuing) and 2 years of video editing experience using CapCut for Tushar and Ankit at NEFFEX EDITZ.',
  path: '/experience',
});

export default function ExperiencePage() {
  return (
    <section className="relative bg-bg py-[clamp(4rem,8vw,7rem)]">
      <div
        className="section-ambient pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-container px-5 sm:px-6 lg:px-8 space-y-10">
        <SectionHeading
          as="h1"
          eyebrow="Background"
          title="Education & Experience"
          description="Verified academic and editing details sourced from the conversation and Tushar's official resume PDF."
        />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {teamMembers.map((member, idx) => (
            <Reveal key={member.id} delay={idx * 0.08}>
              <article className="card-surface p-7 md:p-8 h-full space-y-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-[12px] border border-brand-bright/40 bg-purpleDeep/80 font-heading-tight text-lg font-bold text-text">
                    {member.initials}
                  </div>
                  <div>
                    <h2 className="font-heading-tight text-2xl font-bold text-text">
                      {member.name}
                    </h2>
                    <p className="text-sm text-brand-soft">{member.role}</p>
                  </div>
                </div>

                <ol className="relative space-y-6 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-px before:bg-line">
                  <li className="relative pl-9">
                    <span
                      className="absolute left-[5px] top-1.5 h-3 w-3 rounded-full border-2 border-brand-bright bg-bg"
                      aria-hidden="true"
                    />
                    <p className="mono-label text-brand-soft mb-1 flex items-center gap-1.5">
                      <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                      Education · {member.educationStatus}
                    </p>
                    <h3 className="text-base font-semibold text-text">
                      Bachelor of Commerce (B.Com)
                    </h3>
                    <p className="text-sm text-muted mt-1">
                      Delhi University — School of Open Learning (DU SOL)
                    </p>
                  </li>

                  <li className="relative pl-9">
                    <span
                      className="absolute left-[5px] top-1.5 h-3 w-3 rounded-full border-2 border-brand-bright bg-bg"
                      aria-hidden="true"
                    />
                    <p className="mono-label text-brand-soft mb-1 flex items-center gap-1.5">
                      <Scissors className="h-3.5 w-3.5" aria-hidden="true" />
                      Editing Experience &amp; Software
                    </p>
                    <h3 className="text-base font-semibold text-text">
                      {member.experience}
                    </h3>
                    <p className="text-sm text-muted mt-1">
                      Confirmed editing software: {member.software}
                    </p>
                  </li>
                </ol>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <ResumeCard compact />
        </Reveal>

        <Reveal>
          <div className="card-surface p-7 md:p-8 flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] border border-line bg-purpleDeep/70 text-brand-soft">
              <Users className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-heading-tight text-xl font-semibold text-text">
                Shared Team Collaboration
              </h2>
              <p className="mt-2 text-sm md:text-base text-muted leading-relaxed">
                {siteData.collaborationNote}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
