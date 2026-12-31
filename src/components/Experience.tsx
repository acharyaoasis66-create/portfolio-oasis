import React from 'react';
import { motion } from 'motion/react';
import { EXPERIENCE_TIMELINE } from '../data/portfolio';

export const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      className="py-20 sm:py-28 border-b border-[var(--border)]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs tracking-widest uppercase text-[var(--accent)]">
              06 / Trajectory
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.12] text-[var(--text)]">
              Competitions, hackathons, and building momentum.
            </h2>
            <p className="mt-4 text-sm leading-[1.68] text-[var(--text-secondary)]">
              Verified milestones from college competitions, hackathons, and
              independent product engineering.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
            {EXPERIENCE_TIMELINE.map((entry, idx) => (
              <motion.article
                key={entry.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
              >
                <div className="sm:col-span-3">
                  <p className="font-mono tabular-nums text-xs text-[var(--text-muted)]">
                    {entry.period}
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    {entry.type}
                  </p>
                </div>

                <div className="sm:col-span-9">
                  <h3 className="font-display text-xl font-semibold tracking-[-0.015em] text-[var(--text)]">
                    {entry.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[var(--accent)]">
                    {entry.organization}
                    <span aria-hidden="true" className="mx-1.5 text-[var(--text-muted)]">·</span>
                    <span className="text-[var(--text-secondary)] font-normal">
                      {entry.roleOrTeam}
                    </span>
                  </p>
                  <p className="mt-3 text-sm sm:text-[15px] leading-[1.68] text-[var(--text-secondary)]">
                    {entry.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
