import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Play } from 'lucide-react';
import type { ProjectRecord } from '@/content/types';
import { Badge } from '@/components/Badge';

interface ProjectCardProps {
  project: ProjectRecord;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const hasRealThumbnail = Boolean(project.thumbnailSrc);
  const hasPlayableVideo =
    project.video.kind === 'file' && Boolean(project.video.src);
  const previewSrc = hasPlayableVideo
    ? `${project.video.src}#t=${project.video.previewTimestamp ?? 0.5}`
    : '';
  const isVertical = project.video.orientation === 'vertical';

  return (
    <article className="card-surface card-surface-hover group flex flex-col overflow-hidden h-full">
      <Link
        href={`/projects/${project.slug}`}
        className="relative block aspect-video w-full overflow-hidden border-b border-line bg-surface"
        aria-label={`Watch ${project.title}`}
      >
        {hasRealThumbnail && project.thumbnailSrc ? (
          <Image
            src={project.thumbnailSrc}
            alt={project.thumbnailAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
            className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="relative h-full w-full bg-bg flex items-center justify-center overflow-hidden">
            {isVertical && (
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse 65% 75% at 50% 50%, rgba(124,58,237,0.22), rgba(16,13,24,0.85) 75%)',
                }}
                aria-hidden="true"
              />
            )}
            <video
              src={previewSrc}
              preload="metadata"
              muted
              playsInline
              aria-hidden="true"
              className={
                isVertical
                  ? 'relative z-10 h-full w-auto max-w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.03]'
                  : 'relative z-10 h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]'
              }
            />
            <div
              className="pointer-events-none absolute inset-0 z-20 bg-bg/20 transition-colors duration-200 group-hover:bg-bg/10"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2 flex h-14 w-14 items-center justify-center rounded-full border border-brand-soft/65 bg-bg/85 text-text shadow-cinematic transition-transform duration-200 group-hover:scale-105"
              aria-hidden="true"
            >
              <Play className="h-5 w-5 fill-text translate-x-0.5" />
            </span>
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <Badge variant="brand">Project {project.code}</Badge>
          {project.creatorType === 'Individual' && (
            <Badge variant="individual">Individual</Badge>
          )}
          {project.creatorType === 'Collaborative' && (
            <Badge variant="collaborative">Team Project</Badge>
          )}
          {project.software && <Badge>{project.software}</Badge>}
        </div>

        <h3 className="font-heading-tight text-lg font-semibold text-text group-hover:text-brand-soft transition-colors">
          <Link href={`/projects/${project.slug}`}>{project.title}</Link>
        </h3>

        <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.08em] text-brand-soft">
          {project.category}
        </p>

        <p className="mt-3 text-sm text-muted leading-relaxed flex-1">
          {project.shortDescription}
        </p>

        <div className="mt-5 pt-4 border-t border-line flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
            {isVertical ? 'Vertical Video' : 'Landscape Video'}
          </span>
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-brand-soft hover:text-text transition-colors"
          >
            Watch &amp; Details
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
