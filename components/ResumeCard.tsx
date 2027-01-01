import { Download, ExternalLink, FileText } from 'lucide-react';
import { siteData } from '@/content/site';

interface ResumeCardProps {
  compact?: boolean;
}

export function ResumeCard({ compact = false }: ResumeCardProps) {
  return (
    <div
      className={
        compact
          ? 'card-surface p-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between'
          : 'card-surface p-7 md:p-9 flex flex-col gap-6 md:flex-row md:items-center md:justify-between shadow-cinematic'
      }
    >
      <div className="flex items-start gap-4 max-w-xl">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] border border-brand-bright/40 bg-purpleDeep/75 text-brand-soft">
          <FileText className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <p className="mono-label text-brand-soft mb-1">
            Official Resume · PDF
          </p>
          <h2 className="font-heading-tight text-xl md:text-2xl font-semibold text-text">
            {siteData.resumeOwner} — Video Editor Resume
          </h2>
          <p className="mt-1.5 text-sm text-muted leading-relaxed">
            Actual resume file extracted from the project folder covering education (B.Com, DU SOL — currently pursuing), 2 years of experience, CapCut, and confirmed editing skills.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 shrink-0">
        <a
          href={siteData.resumePdfPath}
          target="_blank"
          rel="noreferrer"
          className="btn-secondary !min-h-[46px]"
        >
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
          View Resume
        </a>
        <a
          href={siteData.resumePdfPath}
          download="Tushar_Professional_Resume.pdf"
          className="btn-primary !min-h-[46px]"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Download Resume (PDF)
        </a>
      </div>
    </div>
  );
}
