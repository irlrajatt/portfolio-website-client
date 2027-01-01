import { projects } from '@/content/projects';
import type { ProjectRecord } from '@/content/types';

export function getProjectBySlug(slug: string): ProjectRecord | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev: ProjectRecord | null;
  next: ProjectRecord | null;
} {
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? projects[idx - 1] : null,
    next: idx < projects.length - 1 ? projects[idx + 1] : null,
  };
}

export function getRelatedProjects(
  current: ProjectRecord,
  limit = 3,
): ProjectRecord[] {
  return projects.filter((p) => p.slug !== current.slug).slice(0, limit);
}

export function getConfirmedCategories(): string[] {
  const set = new Set<string>();
  projects.forEach((p) => {
    if (!p.isCategoryPending && p.category.trim()) {
      set.add(p.category.trim());
    }
  });
  return Array.from(set);
}

export function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function parseEmbedUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (trimmed.includes('youtube-nocookie.com/embed/')) return trimmed;

  try {
    const url = new URL(trimmed);
    const host = url.hostname.replace(/^www\./, '');
    if (host === 'youtube.com' || host === 'm.youtube.com') {
      const id = url.searchParams.get('v');
      if (id) return `https://www.youtube-nocookie.com/embed/${id}`;
      const match = url.pathname.match(/^\/(embed|shorts)\/([^/?]+)/);
      if (match?.[2]) return `https://www.youtube-nocookie.com/embed/${match[2]}`;
    }
    if (host === 'youtu.be') {
      const id = url.pathname.replace('/', '');
      if (id) return `https://www.youtube-nocookie.com/embed/${id}`;
    }
    if (host === 'vimeo.com') {
      const id = url.pathname.replace('/', '').split('/')[0];
      if (id && /^\d+$/.test(id)) return `https://player.vimeo.com/video/${id}`;
    }
  } catch {
    return trimmed;
  }
  return trimmed;
}

export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(' ');
}

export function splitTitleAccent(
  text: string,
  accentWord: string,
): { before: string; accent: string; after: string } {
  const idx = text.toLowerCase().indexOf(accentWord.toLowerCase());
  if (idx === -1) {
    return { before: text, accent: '', after: '' };
  }
  return {
    before: text.slice(0, idx),
    accent: text.slice(idx, idx + accentWord.length),
    after: text.slice(idx + accentWord.length),
  };
}
