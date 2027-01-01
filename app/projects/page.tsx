import { projects } from '@/content/projects';
import { buildPageMetadata } from '@/lib/metadata';
import { SectionHeading } from '@/components/SectionHeading';
import { ProjectsBrowser } from '@/components/ProjectsBrowser';

export const metadata = buildPageMetadata({
  title: 'Projects',
  description:
    'Watch video editing projects by NEFFEX EDITZ — explainer reels, creator storytelling, podcast clips, and lyric montages.',
  path: '/projects',
});

export default function ProjectsPage() {
  return (
    <section className="relative bg-bg py-[clamp(4rem,8vw,7rem)]">
      <div
        className="section-ambient pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-container px-5 sm:px-6 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow="Portfolio"
          title="Projects"
          description="Selected video editing work created by NEFFEX EDITZ across explainer reels, creator storytelling, podcast highlights, and lyric montages."
          className="mb-12"
        />

        <ProjectsBrowser projects={projects} />
      </div>
    </section>
  );
}
