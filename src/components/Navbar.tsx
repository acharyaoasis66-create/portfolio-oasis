import React, { useEffect, useState } from 'react';
import { FileText, Github, Linkedin, Menu, Moon, Sun, X } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { label: 'Story', href: '#about' },
  { label: 'Reel', href: '#projects' },
  { label: 'Code', href: '#github' },
  { label: 'Stack', href: '#skills' },
  { label: 'Connect', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onToggleTheme,
  onOpenResume,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[var(--bg)]/80 backdrop-blur-md border-b border-[var(--border)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
        <a
          href="#home"
          className="font-display text-[17px] font-semibold tracking-tight text-[var(--text)] whitespace-nowrap shrink-0 hover:opacity-80 transition-opacity"
        >
          {PORTFOLIO_CONFIG.name}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text)] transition-colors whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 hover:after:w-full after:bg-[var(--text)] after:transition-[width] after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenResume}
            data-cursor="resume"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 border border-[var(--border-strong)] bg-[var(--surface-glass)] backdrop-blur-sm font-mono text-[11px] uppercase tracking-[0.08em] font-medium text-[var(--text)] hover:border-[var(--text)] transition-colors cursor-pointer whitespace-nowrap"
          >
            <FileText className="w-3.5 h-3.5 text-[var(--accent)]" />
            Resume
          </button>
          <a
            href={PORTFOLIO_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full text-[var(--text-secondary)] hover:text-[var(--text)] hover:bg-[var(--surface-subtle)] transition-colors"
          >
            <Github className="w-[17px] h-[17px]" strokeWidth={1.75} />
          </a>
          <a
            href={PORTFOLIO_CONFIG.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full text-[var(--text-secondary)] hover:text-[var(--text)] hover:bg-[var(--surface-subtle)] transition-colors"
          >
            <Linkedin className="w-[17px] h-[17px]" strokeWidth={1.75} />
          </a>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full text-[var(--text-secondary)] hover:text-[var(--text)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-[17px] h-[17px]" strokeWidth={1.75} />
            ) : (
              <Moon className="w-[17px] h-[17px]" strokeWidth={1.75} />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-[var(--text)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-md px-5 py-5"
        >
          <ul className="flex flex-col gap-1">
            <li>
              <a
                href="#home"
                onClick={() => setMobileOpen(false)}
                className="block py-2.5 text-base font-medium text-[var(--text)] border-b border-[var(--border)]"
              >
                Intro
              </a>
            </li>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-2.5 text-base font-medium text-[var(--text-secondary)] hover:text-[var(--text)] border-b border-[var(--border)]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-5 pt-5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenResume();
              }}
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)] cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              Resume PDF
            </button>
            <a
              href={PORTFOLIO_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text)]"
            >
              <Github className="w-4 h-4" />
              GitHub
            </a>
            <a
              href={PORTFOLIO_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text)]"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
