import { Scissors } from 'lucide-react';
import { siteData } from '@/content/site';
import { buildPageMetadata } from '@/lib/metadata';
import { SectionHeading } from '@/components/SectionHeading';
import { SkillCard } from '@/components/SkillCard';
import { Reveal } from '@/components/Reveal';

export const metadata = buildPageMetadata({
  title: 'Skills',
  description:
    'Confirmed editing software (CapCut) and video editing skills for NEFFEX EDITZ — Tushar and Ankit.',
  path: '/skills',
});

export default function SkillsPage() {
  return (
    <div className="bg-bg">
      <section className="relative py-[clamp(4rem,8vw,7rem)] border-b border-line">
        <div
          className="section-ambient pointer-events-none absolute inset-0 -z-10"
          aria-hidden="true"
        />
        <div className="mx-auto max-w-container px-5 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Verified Capabilities"
            title="Skills & Software"
            description="Only confirmed editing software and skills are displayed below—no invented proficiency percentages or unconfirmed tools."
            className="mb-12"
          />

          {/* Software section */}
          <div className="mb-16">
            <h2 className="font-heading-tight text-2xl font-semibold text-text mb-5">
              Editing Software
            </h2>
            <div className="card-surface p-7 md:p-8 flex flex-col sm:flex-row sm:items-center gap-6 max-w-2xl">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[14px] border border-brand-bright/40 bg-purpleDeep/80 text-brand-soft">
                <Scissors className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-heading-tight text-2xl font-bold text-text">
                  {siteData.softwareConfirmed}
                </h3>
                <p className="mt-1.5 text-sm md:text-base text-muted leading-relaxed">
                  {siteData.softwareNote}
                </p>
              </div>
            </div>
          </div>

          {/* Editing skills section */}
          <div>
            <h2 className="font-heading-tight text-2xl font-semibold text-text mb-6">
              Confirmed Editing &amp; Creative Skills
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {siteData.skills.map((skill, idx) => (
                <Reveal key={skill.id} delay={idx * 0.04}>
                  <SkillCard skill={skill} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
