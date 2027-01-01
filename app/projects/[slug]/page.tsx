import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { projects } from '@/content/projects';
import { siteData } from '@/content/site';
import {
  getAdjacentProjects,
  getProjectBySlug,
  getRelatedProjects,
} from '@/lib/helpers';
import { buildPageMetadata } from '@/lib/metadata';
import { Badge } from '@/components/Badge';
import { VideoPlayer } from '@/components/VideoPlayer';
import { ProjectCard } from '@/components/ProjectCard';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return buildPageMetadata({
      title: 'Project Not Found',
      path: `/projects/${slug}`,
    });
  }
  return buildPageMetadata({
    title: project.title,
    description: project.shortDescription,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const { prev, next } = getAdjacentProjects(project.slug);
  const related = getRelatedProjects(project, 2);

  return (
    <article className="bg-bg py-[clamp(3.5rem,7vw,6rem)]">
      <div className="mx-auto max-w-container px-5 sm:px-6 lg:px-8">
        {/* Back link & breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <Link
            href="/projects"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-brand-soft hover:text-text transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Projects
          </Link>

          <nav aria-label="Breadcrumb" className="mono-label text-muted">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/projects" className="hover:text-text transition-colors">
                  Projects
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-text" aria-current="page">
                {project.title}
              </li>
            </ol>
          </nav>
        </div>

        {/* Header */}
        <header className="mb-10 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <Badge variant="brand">Project {project.code}</Badge>
            <Badge variant="brand">{project.category}</Badge>
            {project.software && <Badge>{project.software}</Badge>}
            {project.creatorType === 'Individual' && (
              <Badge variant="individual">Individual Project</Badge>
            )}
            {project.creatorType === 'Collaborative' && (
              <Badge variant="collaborative">Team Project</Badge>
            )}
          </div>

          <h1 className="font-heading-tight font-bold text-text text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.08]">
            {project.title}
          </h1>
          <p className="mt-4 text-base md:text-lg text-muted leading-relaxed">
            {project.shortDescription}
          </p>
        </header>

        {/* Real video player */}
        <section aria-label="Project video" className="mb-12">
          <VideoPlayer
            src={project.video.src}
            kind={project.video.kind}
            poster={project.thumbnailSrc}
            title={project.title}
            expectedLocalPath={project.video.expectedLocalPath}
            orientation={project.video.orientation}
            mimeType={project.video.mimeType}
            captionsSrc={project.video.captionsSrc}
          />
        </section>

        {/* Highlights & Project Details */}
        <section className="grid grid-cols-1 gap-7 lg:grid-cols-12 mb-14">
          {project.features.length > 0 && (
            <div className="lg:col-span-5 card-surface p-6 md:p-7">
              <h2 className="font-heading-tight text-xl font-semibold text-text mb-4">
                Key Highlights
              </h2>
              <ul className="space-y-3">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm text-muted leading-relaxed"
                  >
                    <CheckCircle2
                      className="h-4 w-4 text-brand-soft shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className={project.features.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12'}>
            <div className="card-surface p-6 md:p-8 h-full">
              <h2 className="font-heading-tight text-xl font-semibold text-text mb-5">
                Project Overview
              </h2>
              <dl className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <dt className="mono-label text-brand-soft mb-1.5">Purpose</dt>
                  <dd className="text-sm text-muted leading-relaxed">{project.purpose}</dd>
                </div>
                <div>
                  <dt className="mono-label text-brand-soft mb-1.5">Editing Software</dt>
                  <dd className="text-sm text-text">{project.software}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="mono-label text-brand-soft mb-1.5">Editing Techniques</dt>
                  <dd className="text-sm text-muted leading-relaxed">
                    {project.editingTechniques}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* Editing Workflow */}
        {project.workflowSteps.length > 0 && (
          <section className="mb-16">
            <div className="card-surface p-6 md:p-8">
              <h2 className="font-heading-tight text-xl font-semibold text-text mb-5">
                Editing Workflow
              </h2>
              <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {project.workflowSteps.map((step, idx) => (
                  <li
                    key={idx}
                    className="rounded-[12px] border border-line bg-surface p-4 text-sm text-muted leading-relaxed"
                  >
                    <span className="mono-label text-brand-soft block mb-1.5">
                      Step 0{idx + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {/* Related projects */}
        <section className="mb-16 pt-12 border-t border-line">
          <h2 className="font-heading-tight text-2xl font-semibold text-text mb-7">
            More Projects
          </h2>
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            {related.map((item) => (
              <ProjectCard key={item.slug} project={item} />
            ))}
          </div>
        </section>

        {/* Contact CTA & Prev/Next */}
        <div className="card-surface p-7 md:p-9 mb-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mono-label text-brand-soft mb-1.5">{siteData.brandName}</p>
            <h2 className="font-heading-tight text-xl font-semibold text-text">
              Interested in collaborating on a video edit?
            </h2>
          </div>
          <Link href="/contact" className="btn-primary shrink-0 self-start sm:self-auto">
            Contact Us
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <nav
          aria-label="Adjacent projects"
          className="pt-8 border-t border-line flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          {prev ? (
            <Link href={`/projects/${prev.slug}`} className="btn-secondary justify-start">
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">Previous: {prev.title}</span>
            </Link>
          ) : (
            <span />
          )}

          {next ? (
            <Link href={`/projects/${next.slug}`} className="btn-secondary justify-end">
              <span className="truncate">Next: {next.title}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </div>
    </article>
  );
}
