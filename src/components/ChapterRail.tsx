import React, { useEffect, useState } from 'react';

const CHAPTERS = [
  { id: 'home', num: '01', label: 'Intro' },
  { id: 'about', num: '02', label: 'Story' },
  { id: 'projects', num: '03', label: 'Reel' },
  { id: 'github', num: '04', label: 'Code' },
  { id: 'skills', num: '05', label: 'Stack' },
  { id: 'experience', num: '06', label: 'Path' },
  { id: 'contact', num: '07', label: 'Connect' },
];

export const ChapterRail: React.FC = () => {
  const [activeId, setActiveId] = useState('home');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setProgress(Math.max(0, Math.min(1, window.scrollY / maxScroll)));

      let current = 'home';
      const probeY = window.scrollY + window.innerHeight * 0.36;
      for (const ch of CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (el && el.offsetTop <= probeY) current = ch.id;
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <aside
      aria-label="Section scrubber"
      className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3"
    >
      <div className="relative flex flex-col items-end gap-3 pr-3.5">
        {/* Background hairline track */}
        <div
          aria-hidden="true"
          className="absolute right-0 top-1 bottom-1 w-px bg-[var(--border-strong)]"
        />
        {/* Live scroll fill indicator */}
        <div
          aria-hidden="true"
          style={{ height: `${Math.round(progress * 100)}%` }}
          className="absolute right-0 top-1 w-px bg-[var(--accent)] transition-[height] duration-150"
        />

        {CHAPTERS.map((ch) => {
          const isActive = activeId === ch.id;
          return (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              className="group flex items-center gap-2 text-right focus-visible:outline-none"
            >
              <span
                className={`text-[11px] font-mono tracking-wide transition-all duration-200 ${
                  isActive
                    ? 'text-[var(--text)] opacity-100 translate-x-0 font-medium'
                    : 'text-[var(--text-muted)] opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0'
                }`}
              >
                {ch.label}
              </span>
              <span
                className={`font-mono text-[10px] transition-colors ${
                  isActive
                    ? 'text-[var(--accent)] font-semibold'
                    : 'text-[var(--text-muted)] group-hover:text-[var(--text)]'
                }`}
              >
                {ch.num}
              </span>
            </a>
          );
        })}
      </div>
    </aside>
  );
};
