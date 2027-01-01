import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SKILL_GROUPS } from '../data/portfolio';

export const Skills: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeGroup = SKILL_GROUPS[activeIndex];

  return (
    <section
      id="skills"
      className="py-24 sm:py-32 border-b border-[var(--border)]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <p className="font-mono text-xs tracking-widest uppercase text-[var(--accent)]">
              05 / Technical Stack
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.2rem)] font-bold tracking-[-0.03em] leading-[1.08] text-[var(--text)]">
              Interactive{' '}
              <span className="font-[family-name:var(--font-serif)] italic font-normal text-[1.12em] text-[var(--accent)]">
                Capability
              </span>{' '}
              Map
            </h2>
          </div>

          <p className="text-sm text-[var(--text-secondary)] max-w-[40ch] leading-relaxed">
            No fake percentage bars — select a domain to inspect the languages,
            frameworks, and concepts used across real builds.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Vertical tactile domain selector */}
          <div
            role="tablist"
            aria-label="Skill domains"
            className="lg:col-span-5 flex flex-col divide-y divide-[var(--border)] border-y border-[var(--border)]"
          >
            {SKILL_GROUPS.map((group, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={group.category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className="relative w-full text-left py-5 px-4 flex items-center justify-between gap-4 cursor-pointer transition-colors group"
                >
                  {isActive && (
                    <motion.div
                      layoutId="skill-domain-highlight"
                      transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                      className="absolute inset-0 bg-[var(--surface-glass)] backdrop-blur-sm border-l-2 border-[var(--accent)]"
                    />
                  )}
                  <div className="relative z-10 min-w-0">
                    <span
                      className={`font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] transition-colors ${
                        isActive
                          ? 'text-[var(--text)]'
                          : 'text-[var(--text-muted)] group-hover:text-[var(--text)]'
                      }`}
                    >
                      {group.category}
                    </span>
                  </div>
                  <span className="relative z-10 font-mono text-xs text-[var(--text-muted)] shrink-0">
                    0{idx + 1} · {group.items.length}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Spotlight spatial monograph stage */}
          <div className="relative lg:col-span-7 min-h-[340px] border border-[var(--border-strong)] bg-[var(--surface-glass)] backdrop-blur-md p-7 sm:p-10 flex flex-col justify-between">
            <span aria-hidden="true" className="absolute -top-1.5 -right-1.5 w-3 h-3 border-t-2 border-r-2 border-[var(--accent)]" />
            <span aria-hidden="true" className="absolute -bottom-1.5 -left-1.5 w-3 h-3 border-b-2 border-l-2 border-[var(--accent)]" />
            <AnimatePresence mode="wait">
              <motion.div
                key={activeGroup.category}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-center justify-between gap-4 mb-3">
                  <span className="font-mono text-xs text-[var(--accent)] uppercase tracking-wider">
                    Domain 0{activeIndex + 1}
                  </span>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {activeGroup.items.length} items
                  </span>
                </div>

                <h3 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text)] tracking-[-0.025em]">
                  {activeGroup.category}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-[var(--text-secondary)] max-w-lg leading-relaxed">
                  {activeGroup.description}
                </p>

                <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeGroup.items.map((item, i) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.24,
                        delay: i * 0.04,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="flex items-center justify-between gap-3 py-3.5 px-4 border border-[var(--border)] bg-[var(--bg)]/50 hover:border-[var(--border-strong)] transition-colors"
                    >
                      <span className="font-display text-base font-medium text-[var(--text)]">
                        {item.name}
                      </span>
                      <span
                        className={`font-mono text-[11px] uppercase tracking-wider shrink-0 ${
                          item.stage === 'Core'
                            ? 'text-[var(--accent)] font-semibold'
                            : 'text-[var(--text-muted)]'
                        }`}
                      >
                        {item.stage}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <p className="mt-8 pt-5 border-t border-[var(--border)] text-[10px] font-mono uppercase tracking-[0.08em] text-[var(--text-muted)]">
              CORE (FREQUENTLY SHIPPED) · WORKING (PROJECT EXPERIENCE) · EXPLORING (ACTIVELY LEARNING)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
