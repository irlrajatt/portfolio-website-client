import { siteData } from '@/content/site';
import { cn } from '@/lib/helpers';

interface WordmarkProps {
  compact?: boolean;
  className?: string;
}

export function Wordmark({ compact = false, className }: WordmarkProps) {
  return (
    <span className={cn('inline-flex items-center gap-3', className)}>
      <span
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-brand-bright/40 bg-purpleDeep font-heading-tight text-xs font-bold tracking-wider text-text"
        style={{
          backgroundImage:
            'linear-gradient(135deg, rgba(124,58,237,0.85), rgba(27,16,48,0.95))',
        }}
        aria-hidden="true"
      >
        {siteData.monogram}
      </span>
      {!compact && (
        <span className="font-heading-tight text-sm sm:text-base font-bold tracking-[0.08em] text-text whitespace-nowrap">
          NEFFEX{' '}
          <span className="text-brand-bright">EDITZ</span>
        </span>
      )}
    </span>
  );
}
