import { cn } from '@/lib/helpers';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'brand' | 'pending' | 'individual' | 'collaborative';
  className?: string;
}

export function Badge({
  children,
  variant = 'default',
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-[10px] border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] whitespace-nowrap',
        variant === 'default' && 'border-line bg-surface/90 text-muted',
        variant === 'brand' && 'border-brand-bright/50 bg-brand/15 text-brand-soft',
        variant === 'pending' && 'border-brand-soft/30 bg-purpleDeep/60 text-brand-soft',
        variant === 'individual' && 'border-line bg-surface text-text',
        variant === 'collaborative' && 'border-brand-bright/45 bg-brand/15 text-brand-soft',
        className,
      )}
    >
      {children}
    </span>
  );
}
