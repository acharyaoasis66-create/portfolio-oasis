import React, { useMemo, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  ArrowUpRight,
  ExternalLink,
  Film,
  Github,
  LayoutGrid,
  Play,
} from 'lucide-react';
import {
  PROJECTS,
  ProjectCategory,
  ProjectItem,
} from '../data/portfolio';
import { ProjectArtwork } from './ProjectArtwork';
import { ProjectDetailModal } from './ProjectDetailModal';
import { TiltCard } from './TiltCard';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Full Stack',
  'AI / Machine Learning',
  'Productivity',
  'Education',
  'Experiments',
];

function getHost(url?: string): string | null {
  if (!url) return null;
  try {
    return new URL(url).hostname;
  } catch {
    return null;
  }
}

const SpreadVisual: React.FC<{ project: ProjectItem }> = ({ project }) => {
  const [failed, setFailed] = useState(false);
  const liveUrl = project.links.find((l) => l.kind === 'live')?.url;
  const host = getHost(liveUrl);

  return (
    <div className="flex flex-col w-full border border-[var(--border-strong)] bg-[var(--surface-subtle)]">
      {host && (
        <div className="flex items-center justify-between px-4 py-2 border-b border-[var(--border)] bg-[var(--surface)]/95">
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--accent)]">
            LIVE
          </span>
          <span className="font-mono text-[11px] text-[var(--text-muted)] truncate mx-3">
            {host}
          </span>
          <span className="w-8" aria-hidden="true" />
        </div>
      )}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--surface-subtle)]">
        {project.image && !failed ? (
          <img
            src={project.image}
            alt={project.imageAlt || project.title}
            loading="lazy"
            onError={() => setFailed(true)}
            className={`w-full h-full object-cover ${host ? 'object-top' : 'object-center'} transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]`}
          />
        ) : project.artworkKey ? (
          <ProjectArtwork artworkKey={project.artworkKey} />
        ) : (
          <div className="w-full h-full flex items-center justify-center p-6 text-[var(--text-muted)] font-display text-lg">
            {project.title}
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * Desktop sticky horizontal cinema reel scrubbed directly by vertical scroll.
 */
const CinemaReelTrack: React.FC<{
  items: ProjectItem[];
  onSelect: (project: ProjectItem, tab?: 'photo' | 'demo') => void;
}> = ({ items, onSelect }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  // Slide horizontally across N-1 viewport-width slides smoothly
  const slidePercent = items.length > 1 ? -((items.length - 1) / items.length) * 100 : 0;
  const x = useTransform(scrollYProgress, [0, 1], ['0%', `${slidePercent}%`]);
  const barScaleX = useTransform(scrollYProgress, [0, 1], [0.06, 1]);

  return (
    <div
      ref={trackRef}
      style={{ height: `${Math.max(220, items.length * 72)}vh` }}
      className="relative hidden lg:block"
    >
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden pt-16">
        <motion.div
          style={{ x, width: `${items.length * 100}%` }}
          className="flex items-center will-change-transform"
        >
          {items.map((project, index) => {
            const liveLink = project.links.find((l) => l.kind === 'live');
            const githubLink = project.links.find((l) => l.kind === 'github');
            const num = String(index + 1).padStart(2, '0');
            const total = String(items.length).padStart(2, '0');

            return (
              <div
                key={project.id}
                style={{ width: `${100 / items.length}%` }}
                className="px-14 xl:px-24 shrink-0"
              >
                <article className="relative group mx-auto max-w-6xl grid grid-cols-12 gap-8 xl:gap-12 items-center border border-[var(--border-strong)] bg-[var(--surface-glass)] backdrop-blur-md p-7 xl:p-10 shadow-2xl">
                  {/* Corner registration marks */}
                  <span aria-hidden="true" className="absolute -top-1.5 -left-1.5 w-3 h-3 border-t-2 border-l-2 border-[var(--accent)]" />
                  <span aria-hidden="true" className="absolute -bottom-1.5 -right-1.5 w-3 h-3 border-b-2 border-r-2 border-[var(--accent)]" />
                  {/* Visual viewport */}
                  <button
                    type="button"
                    onClick={() => onSelect(project)}
                    data-cursor="view"
                    data-cursor-label="CASE STUDY"
                    className="col-span-7 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                    aria-label={`Inspect ${project.title} case study`}
                  >
                    <SpreadVisual project={project} />
                  </button>

                  {/* Editorial meta column */}
                  <div className="col-span-5 flex flex-col justify-between gap-6">
                    <div>
                      <div className="flex items-center justify-between gap-3 font-mono text-xs">
                        <span className="text-[var(--accent)] font-medium">
                          FRAME {num} / {total}
                        </span>
                        <span className="text-[var(--text-muted)] uppercase tracking-wider">
                          {project.status} · {project.year}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-4xl xl:text-[2.75rem] font-bold tracking-[-0.03em] leading-[1.06] text-[var(--text)]">
                        {project.title}
                      </h3>

                      <p className="mt-4 text-[15px] leading-[1.7] text-[var(--text-secondary)]">
                        {project.summary}
                      </p>

                      {project.recognition && (
                        <p className="mt-4 text-xs font-mono text-[var(--accent)]">
                          ★ {project.recognition}
                        </p>
                      )}

                      <ul className="mt-5 space-y-1.5 text-sm text-[var(--text-secondary)]">
                        {project.highlights.slice(0, 3).map((h) => (
                          <li
                            key={h}
                            className="pl-3.5 relative before:content-[''] before:w-1.5 before:h-1.5 before:rounded-full before:bg-[var(--accent)]/80 before:absolute before:left-0 before:top-[0.6em] line-clamp-1"
                          >
                            {h}
                          </li>
                        ))}
                      </ul>

                      <p className="mt-5 font-mono text-[11px] text-[var(--text-muted)] leading-relaxed">
                        {project.tech.slice(0, 6).join(' · ')}
                      </p>
                    </div>

                    <div className="pt-5 border-t border-[var(--border)] flex flex-wrap items-center gap-3">
                      {liveLink && (
                        <a
                          href={liveLink.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--text)] text-[var(--bg)] text-xs font-mono uppercase tracking-[0.08em] font-semibold hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors whitespace-nowrap"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          Visit Live
                        </a>
                      )}
                      {githubLink && (
                        <a
                          href={githubLink.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 border border-[var(--border-strong)] text-[var(--text)] text-xs font-mono uppercase tracking-[0.08em] font-medium hover:border-[var(--text)] transition-colors whitespace-nowrap"
                        >
                          <Github className="w-3.5 h-3.5" />
                          Code
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => onSelect(project, 'demo')}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2.5 border border-[var(--accent)]/60 text-[var(--accent)] text-xs font-mono uppercase tracking-[0.08em] font-medium hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <Play className="w-3 h-3" />
                        Try Demo
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelect(project, 'photo')}
                        className="ml-auto inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.06em] font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer transition-colors"
                      >
                        Details
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </motion.div>

        {/* Minimal horizontal reel progress scrubber */}
        <div className="mx-auto max-w-7xl w-full px-10 xl:px-20 mt-8 flex items-center gap-4">
          <span className="font-mono text-[11px] text-[var(--text-muted)] shrink-0">
            01
          </span>
          <div className="relative flex-1 h-[2px] bg-[var(--border-strong)] overflow-hidden rounded-full">
            <motion.div
              style={{ scaleX: barScaleX }}
              className="absolute inset-0 bg-[var(--accent)] origin-left"
            />
          </div>
          <span className="font-mono text-[11px] text-[var(--text-muted)] shrink-0">
            {String(items.length).padStart(2, '0')} · SCROLL TO GLIDE
          </span>
        </div>
      </div>
    </div>
  );
};

const ProjectGridCard: React.FC<{
  project: ProjectItem;
  onSelect: (project: ProjectItem, tab?: 'photo' | 'demo') => void;
}> = ({ project, onSelect }) => {
  const liveLink = project.links.find((l) => l.kind === 'live');
  const githubLink = project.links.find((l) => l.kind === 'github');

  return (
    <TiltCard maxTilt={3} className="h-full">
      <article className="group h-full flex flex-col border border-[var(--border)] bg-[var(--surface-glass)] backdrop-blur-sm overflow-hidden transition-colors duration-200 hover:border-[var(--text)] shadow-sm">
        <button
          type="button"
          onClick={() => onSelect(project)}
          data-cursor="view"
          data-cursor-label="CASE STUDY"
          className="text-left cursor-pointer"
          aria-label={`View details for ${project.title}`}
        >
          <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--surface-subtle)]">
            {project.image ? (
              <img
                src={project.image}
                alt={project.imageAlt || project.title}
                loading="lazy"
                className={`w-full h-full object-cover ${liveLink ? 'object-top' : 'object-center'} transition-transform duration-500 group-hover:scale-[1.03]`}
              />
            ) : project.artworkKey ? (
              <ProjectArtwork artworkKey={project.artworkKey} />
            ) : null}
          </div>
        </button>

        <div className="flex flex-col flex-1 p-6">
          <div className="font-mono text-[11px] text-[var(--text-muted)] mb-2">
            {project.status} · {project.year}
          </div>
          <h3 className="font-display text-xl font-semibold text-[var(--text)]">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="text-left hover:text-[var(--accent)] transition-colors cursor-pointer"
            >
              {project.title}
            </button>
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] flex-1">
            {project.summary}
          </p>
          <p className="mt-4 font-mono text-[11px] text-[var(--text-muted)]">
            {project.tech.slice(0, 4).join(' · ')}
          </p>
          <div className="mt-5 pt-4 border-t border-[var(--border)] flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onSelect(project, 'demo')}
                className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider font-medium text-[var(--accent)] hover:underline cursor-pointer"
              >
                <Play className="w-3 h-3" />
                Demo
              </button>
              <button
                type="button"
                onClick={() => onSelect(project, 'photo')}
                className="font-semibold text-[var(--text)] hover:text-[var(--accent)] cursor-pointer"
              >
                Case study
              </button>
            </div>
            <div className="flex items-center gap-4">
              {githubLink && (
                <a
                  href={githubLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--text)]"
                >
                  <Github className="w-3.5 h-3.5" />
                  Code
                </a>
              )}
              {liveLink && (
                <a
                  href={liveLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--accent)] font-medium hover:opacity-80"
                >
                  Live
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </article>
    </TiltCard>
  );
};

export const Projects: React.FC = () => {
  const [viewMode, setViewMode] = useState<'reel' | 'grid'>('reel');
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [modalTab, setModalTab] = useState<'photo' | 'demo'>('photo');

  const openProject = (project: ProjectItem, tab: 'photo' | 'demo' = 'photo') => {
    setModalTab(tab);
    setSelectedProject(project);
  };

  const reelItems = useMemo(
    () => PROJECTS.filter((p) => p.tier !== 'academic'),
    []
  );
  const academic = useMemo(
    () => PROJECTS.filter((p) => p.tier === 'academic'),
    []
  );

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(activeCategory));
  }, [activeCategory]);

  return (
    <section
      id="projects"
      className="relative pt-24 pb-20 sm:pt-32 sm:pb-24 border-b border-[var(--border)]"
    >
      {/* Section Header */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8 mb-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs tracking-widest uppercase text-[var(--accent)]">
              03 / Selected Work
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,4.5vw,3.6rem)] font-bold tracking-[-0.03em] leading-[1.06] text-[var(--text)]">
              Product{' '}
              <span className="font-[family-name:var(--font-serif)] italic font-normal text-[1.12em] text-[var(--accent)]">
                Cinema
              </span>{' '}
              Reel
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Mode Switch: Reel vs Grid */}
            <div className="hidden lg:inline-flex items-center border border-[var(--border-strong)] bg-[var(--surface-glass)] backdrop-blur-sm">
              <button
                type="button"
                onClick={() => setViewMode('reel')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.08em] font-medium transition-colors cursor-pointer ${
                  viewMode === 'reel'
                    ? 'bg-[var(--text)] text-[var(--bg)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text)]'
                }`}
              >
                <Film className="w-3.5 h-3.5" />
                Reel
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.08em] font-medium transition-colors cursor-pointer border-l border-[var(--border)] ${
                  viewMode === 'grid'
                    ? 'bg-[var(--text)] text-[var(--bg)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text)]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                Index
              </button>
            </div>
          </div>
        </div>

        {/* Filter bar visible in Grid mode (or always on mobile) */}
        <div
          className={`${
            viewMode === 'reel' ? 'lg:hidden' : 'flex'
          } flex-wrap items-center gap-1.5 mt-8 pt-6 border-t border-[var(--border)]`}
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[var(--text)] text-[var(--bg)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text)] hover:bg-[var(--surface-subtle)]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop Cinema Reel Mode */}
      {viewMode === 'reel' ? (
        <>
          <CinemaReelTrack items={reelItems} onSelect={openProject} />
          {/* Mobile / tablet clean stacked reel */}
          <div className="lg:hidden mx-auto max-w-6xl px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((project) => (
              <ProjectGridCard
                key={project.id}
                project={project}
                onSelect={openProject}
              />
            ))}
          </div>
        </>
      ) : (
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <ProjectGridCard
              key={project.id}
              project={project}
              onSelect={openProject}
            />
          ))}
        </div>
      )}

      {/* Academic & Experimental Ledger */}
      <div className="mx-auto max-w-6xl px-5 sm:px-8 mt-20 pt-12 border-t border-[var(--border)]">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
          <h3 className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
            Academic &amp; Technical Experiments
          </h3>
          <p className="text-xs text-[var(--text-muted)]">
            Research, hardware coursework, and competition builds.
          </p>
        </div>

        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {academic.map((project) => (
            <div
              key={project.id}
              className="w-full text-left py-5 px-3 -mx-3 flex flex-col sm:flex-row sm:items-center gap-5 group hover:bg-[var(--surface-glass)] transition-colors"
            >
              {project.image && (
                <button
                  type="button"
                  onClick={() => openProject(project, 'photo')}
                  data-cursor="view"
                  data-cursor-label="CASE STUDY"
                  className="relative w-full sm:w-44 aspect-[16/10] shrink-0 overflow-hidden border border-[var(--border)] bg-[var(--surface-subtle)] cursor-pointer"
                >
                  <img
                    src={project.image}
                    alt={project.imageAlt || project.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                  />
                </button>
              )}
              <button
                type="button"
                onClick={() => openProject(project, 'photo')}
                className="flex-1 min-w-0 max-w-2xl text-left cursor-pointer"
              >
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-display text-lg font-semibold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
                    {project.title}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    {project.status}
                  </span>
                </div>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {project.summary}
                </p>
              </button>
              <div className="flex items-center gap-3 sm:ml-auto shrink-0">
                <button
                  type="button"
                  onClick={() => openProject(project, 'demo')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--accent)]/60 text-[var(--accent)] font-mono text-[10px] uppercase tracking-wider hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors cursor-pointer"
                >
                  <Play className="w-3 h-3" />
                  Try Demo
                </button>
                <button
                  type="button"
                  onClick={() => openProject(project, 'photo')}
                  aria-label={`Open ${project.title} details`}
                  className="text-[var(--text-muted)] hover:text-[var(--accent)] cursor-pointer transition-transform duration-200 hover:translate-x-0.5 hover:-translate-y-0.5"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        initialTab={modalTab}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
