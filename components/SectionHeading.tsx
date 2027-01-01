import { cn } from '@/lib/helpers';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  as = 'h2',
  className,
}: SectionHeadingProps) {
  const Tag = as;
  return (
    <div
      className={cn(
        'relative',
        align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl',
        className,
      )}
    >
      {eyebrow && (
        <p className="mono-label text-brand-soft mb-3">{eyebrow}</p>
      )}
      <Tag
        className={cn(
          'font-heading-tight font-bold text-text',
          as === 'h1'
            ? 'text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.08]'
            : 'text-[clamp(1.75rem,3.4vw,2.5rem)] leading-[1.15]',
        )}
      >
        {title}
      </Tag>
      {description && (
        <p className="mt-4 text-base md:text-lg text-muted leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
