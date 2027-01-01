import Image from 'next/image';
import {
  Download,
  ExternalLink,
  GraduationCap,
  Instagram,
  MessageCircle,
  Phone,
  Scissors,
} from 'lucide-react';
import { siteData } from '@/content/site';
import { teamMembers } from '@/content/team';
import { buildPageMetadata } from '@/lib/metadata';
import { SectionHeading } from '@/components/SectionHeading';
import { Badge } from '@/components/Badge';
import { Reveal } from '@/components/Reveal';

export const metadata = buildPageMetadata({
  title: 'Team',
  description:
    'Meet Tushar and Ankit — the two video editors and creative team members behind NEFFEX EDITZ.',
  path: '/team',
});

export default function TeamPage() {
  return (
    <section className="relative bg-bg py-[clamp(4rem,8vw,7rem)]">
      <div
        className="section-ambient pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-container px-5 sm:px-6 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow={`${siteData.brandName} · ${siteData.tagline}`}
          title="The Team"
          description="Two members. Two years of video editing experience each. Shared focus on video editing and creative content production using CapCut."
          className="mb-12"
        />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {teamMembers.map((member, idx) => (
            <Reveal key={member.id} delay={idx * 0.08}>
              <article className="card-surface p-7 md:p-8 h-full flex flex-col gap-6">
                <div className="relative aspect-[4/5] max-w-[340px] w-full overflow-hidden rounded-[16px] border border-line bg-surface">
                  {member.photoSrc ? (
                    <Image
                      src={member.photoSrc}
                      alt={member.photoAlt}
                      fill
                      priority={idx === 0}
                      sizes="(max-width: 768px) 100vw, 340px"
                      className="object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                      <div
                        className="flex h-20 w-20 items-center justify-center rounded-full border border-brand-bright/45 bg-purpleDeep/80 font-heading-tight text-3xl font-bold text-text mb-3"
                        aria-hidden="true"
                      >
                        {member.initials}
                      </div>
                      <span className="mono-label text-muted">
                        Photo awaiting upload
                      </span>
                    </div>
                  )}
                </div>

                <div className="space-y-4 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-heading-tight text-2xl font-bold text-text">
                      {member.name}
                    </h2>
                    <Badge variant="brand">2 Years Experience</Badge>
                  </div>

                  <p className="text-sm font-medium text-brand-soft">
                    {member.role}
                  </p>

                  <p className="text-sm text-muted leading-relaxed">
                    {member.summary}
                  </p>

                  <ul className="space-y-2.5 text-sm text-muted pt-2 border-t border-line">
                    <li className="flex items-start gap-2.5">
                      <GraduationCap className="h-4 w-4 text-brand-soft shrink-0 mt-0.5" aria-hidden="true" />
                      <span>
                        {member.education} ({member.educationStatus})
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Scissors className="h-4 w-4 text-brand-soft shrink-0" aria-hidden="true" />
                      <span>Editing software: {member.software}</span>
                    </li>
                  </ul>

                  <div className="pt-2">
                    <p className="mono-label text-muted mb-2.5">
                      Confirmed Editing Skills
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {siteData.skills.map((skill) => (
                        <span key={skill.id} className="chip">
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-line flex flex-wrap gap-2.5">
                  <a
                    href={member.phoneHref}
                    className="btn-secondary !min-h-[42px] !px-4 text-sm"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    {member.phone}
                  </a>
                  <a
                    href={member.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary !min-h-[42px] !px-4 text-sm"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp
                  </a>
                  {member.instagramUrl && member.instagramHandle && (
                    <a
                      href={member.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-secondary !min-h-[42px] !px-4 text-sm"
                    >
                      <Instagram className="h-4 w-4" aria-hidden="true" />
                      {member.instagramHandle}
                    </a>
                  )}
                  {member.resumePdfPath && (
                    <>
                      <a
                        href={member.resumePdfPath}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-secondary !min-h-[42px] !px-4 text-sm"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        View Resume
                      </a>
                      <a
                        href={member.resumePdfPath}
                        download="Tushar_Professional_Resume.pdf"
                        className="btn-primary !min-h-[42px] !px-4 text-sm"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        Download PDF
                      </a>
                    </>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
