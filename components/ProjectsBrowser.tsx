'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import type { ProjectRecord } from '@/content/types';
import { getConfirmedCategories, cn } from '@/lib/helpers';
import { ProjectCard } from '@/components/ProjectCard';

interface ProjectsBrowserProps {
  projects: ProjectRecord[];
}

export function ProjectsBrowser({ projects }: ProjectsBrowserProps) {
  const categories = useMemo(() => getConfirmedCategories(), []);
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      const catMatch =
        selectedCategory === 'All' || project.category === selectedCategory;
      const queryMatch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q) ||
        project.shortDescription.toLowerCase().includes(q);
      return catMatch && queryMatch;
    });
  }, [projects, query, selectedCategory]);

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-10">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {['All', ...categories].map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                'chip cursor-pointer min-h-[36px]',
                selectedCategory === cat && 'chip-active',
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects..."
            aria-label="Search projects"
            className="w-full min-h-[44px] rounded-[12px] border border-line bg-surface pl-10 pr-4 text-sm text-text placeholder:text-muted/70"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="card-surface p-10 text-center">
          <p className="text-base font-medium text-text">No matching projects found</p>
          <p className="mt-2 text-sm text-muted">
            Try clearing your search or selecting another category.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('All');
            }}
            className="btn-secondary mt-5"
          >
            Show all projects
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
