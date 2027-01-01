import {
  BookOpen,
  Captions,
  Clapperboard,
  Megaphone,
  Sparkles,
  Type,
  Volume2,
  Youtube,
} from 'lucide-react';
import type { SkillItem } from '@/content/types';

const ICONS = {
  clapperboard: Clapperboard,
  youtube: Youtube,
  sparkles: Sparkles,
  type: Type,
  volume: Volume2,
  captions: Captions,
  book: BookOpen,
  megaphone: Megaphone,
};

interface SkillCardProps {
  skill: SkillItem;
}

export function SkillCard({ skill }: SkillCardProps) {
  const Icon = ICONS[skill.iconKey];

  return (
    <article className="card-surface card-surface-hover p-6 h-full flex flex-col gap-4">
      <div className="flex h-11 w-11 items-center justify-center rounded-[12px] border border-line bg-purpleDeep/70 text-brand-soft">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <div>
        <p className="mono-label text-muted mb-1.5">{skill.category}</p>
        <h3 className="font-heading-tight text-lg font-semibold text-text">
          {skill.name}
        </h3>
        <p className="mt-2 text-sm text-muted leading-relaxed">
          {skill.description}
        </p>
      </div>
    </article>
  );
}
