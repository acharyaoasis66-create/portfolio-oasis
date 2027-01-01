import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ExternalLink, Github, Image as ImageIcon, Play, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolio';
import { ProjectArtwork } from './ProjectArtwork';
import { ProjectMiniPreview } from './ProjectMiniPreviews';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  initialTab?: 'photo' | 'demo';
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  initialTab = 'photo',
  onClose,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const [viewTab, setViewTab] = useState<'photo' | 'demo'>(initialTab);

  useEffect(() => {
    setImgFailed(false);
    setViewTab(initialTab);
  }, [project?.id, initialTab]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl"
          >
            {/* Header bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-7 py-3.5 border-b border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-sm">
              <div className="text-xs text-[var(--text-muted)] truncate">
                <span>{project.status}</span>
                <span aria-hidden="true" className="mx-1.5">·</span>
                <span className="font-mono tabular-nums">{project.year}</span>
                <span aria-hidden="true" className="mx-1.5 hidden sm:inline">·</span>
                <span className="hidden sm:inline">{project.categories.join(' / ')}</span>
              </div>
              <div className="flex items-center gap-2.5 shrink-0">
                <div className="inline-flex border border-[var(--border-strong)] bg-[var(--bg)]">
                  <button
                    type="button"
                    onClick={() => setViewTab('photo')}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider cursor-pointer transition-colors ${
                      viewTab === 'photo'
                        ? 'bg-[var(--text)] text-[var(--bg)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text)]'
                    }`}
                  >
                    <ImageIcon className="w-3 h-3" />
                    Preview
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewTab('demo')}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider cursor-pointer border-l border-[var(--border)] transition-colors ${
                      viewTab === 'demo'
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--accent)]'
                    }`}
                  >
                    <Play className="w-3 h-3" />
                    Try Demo
                  </button>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project details"
                  className="inline-flex items-center justify-center w-9 h-9 text-[var(--text-secondary)] hover:text-[var(--text)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Visual preview / interactive mini-app demo */}
            {viewTab === 'demo' ? (
              <div className="w-full flex flex-col">
                <ProjectMiniPreview projectId={project.id} />
              </div>
            ) : (
              <div className="aspect-[16/9] w-full bg-[var(--surface-subtle)] border-b border-[var(--border)] overflow-hidden">
                {project.image && !imgFailed ? (
                  <img
                    src={project.image}
                    alt={project.imageAlt || project.title}
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : project.artworkKey ? (
                  <ProjectArtwork artworkKey={project.artworkKey} />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-[var(--text-muted)] font-display text-xl">
                    {project.title}
                  </div>
                )}
              </div>
            )}

            {/* Body content */}
            <div className="p-6 sm:p-8 space-y-7">
              <div>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[var(--text)]"
                >
                  {project.title}
                </h3>
                <p className="mt-2 text-[15px] sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  {project.summary}
                </p>
                {project.recognition && (
                  <p className="mt-3 text-sm font-medium text-[var(--accent)]">
                    Recognition: {project.recognition}
                  </p>
                )}
              </div>

              {/* Action links */}
              {project.links.length > 0 && (
                <div className="flex flex-wrap items-center gap-3 pb-6 border-b border-[var(--border)]">
                  {project.links.map((link) => {
                    const isPrimary = link.kind === 'live';
                    const isGitHub = link.kind === 'github' || link.kind === 'secondary-github';
                    return (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                          isPrimary
                            ? 'bg-[var(--text)] text-[var(--bg)] hover:opacity-90'
                            : 'border border-[var(--border-strong)] text-[var(--text)] hover:bg-[var(--surface-subtle)]'
                        }`}
                      >
                        {isGitHub ? (
                          <Github className="w-4 h-4" />
                        ) : (
                          <ExternalLink className="w-4 h-4" />
                        )}
                        {link.label}
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                      </a>
                    );
                  })}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                <div>
                  <h4 className="text-xs font-medium text-[var(--text-muted)] mb-2.5">
                    Problem it addresses
                  </h4>
                  <p className="text-sm leading-[1.7] text-[var(--text-secondary)]">
                    {project.problem}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-medium text-[var(--text-muted)] mb-2.5">
                    Technology &amp; Focus
                  </h4>
                  <p className="text-sm leading-[1.7] text-[var(--text)]">
                    {project.tech.join(' · ')}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-medium text-[var(--text-muted)] mb-3">
                  Key highlights
                </h4>
                <ul className="space-y-2.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="text-sm leading-relaxed text-[var(--text-secondary)] pl-4 relative before:content-[''] before:w-1 before:h-1 before:rounded-full before:bg-[var(--text-muted)] before:absolute before:left-0 before:top-[0.65em]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {project.secondaryImage && (
                <div className="pt-5 border-t border-[var(--border)] space-y-3">
                  <h4 className="text-xs font-mono text-[var(--text-muted)]">
                    ADDITIONAL LIVE DEPLOYMENT PREVIEW
                  </h4>
                  <div className="border border-[var(--border-strong)] overflow-hidden bg-[var(--surface-subtle)]">
                    <img
                      src={project.secondaryImage}
                      alt={project.secondaryImageAlt || `${project.title} additional preview`}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                </div>
              )}

              {project.architectureNote && (
                <div className="pt-5 border-t border-[var(--border)]">
                  <h4 className="text-xs font-medium text-[var(--text-muted)] mb-2">
                    Architecture &amp; Deployment Note
                  </h4>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.architectureNote}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
