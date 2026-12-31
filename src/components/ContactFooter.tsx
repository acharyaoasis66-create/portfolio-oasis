import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';

interface ContactFooterProps {
  onOpenResume: () => void;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({ onOpenResume }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Safe fallback
    }
  };

  return (
    <>
      <section id="contact" className="py-24 sm:py-36">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="font-mono text-xs tracking-widest uppercase text-[var(--accent)]">
            07 / Connect
          </p>
          <h2 className="mt-4 font-display text-[clamp(2.4rem,5.4vw,4.6rem)] font-bold tracking-[-0.035em] leading-[1.03] text-[var(--text)] max-w-4xl">
            Let&apos;s build something people remember.
          </h2>
          <p className="mt-5 text-base sm:text-lg leading-[1.7] text-[var(--text-secondary)] max-w-[56ch]">
            Always glad to connect with developers, founders, recruiters, and
            anyone working on ambitious software.
          </p>

          {/* Monumental interactive email bar */}
          <div className="mt-12 py-8 border-y border-[var(--border-strong)] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <a
              href={`mailto:${PORTFOLIO_CONFIG.email}`}
              className="group inline-flex items-center gap-3 font-display text-[clamp(1.25rem,3.4vw,2.6rem)] font-semibold tracking-[-0.025em] text-[var(--text)] hover:text-[var(--accent)] transition-colors break-all"
            >
              <Mail className="w-6 h-6 sm:w-8 sm:h-8 text-[var(--accent)] shrink-0" />
              <span>{PORTFOLIO_CONFIG.email}</span>
            </a>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--text)] text-[var(--bg)] text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    Copied Email
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy Email
                  </>
                )}
              </button>
              <a
                href={`mailto:${PORTFOLIO_CONFIG.email}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface-glass)] backdrop-blur-sm text-sm font-medium text-[var(--text)] hover:bg-[var(--surface-subtle)] transition-colors whitespace-nowrap"
              >
                Send Email
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Resume & Social Channels */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
            <a
              href={PORTFOLIO_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 rounded-2xl border border-[var(--border)] bg-[var(--surface-glass)] backdrop-blur-sm hover:border-[var(--border-strong)] transition-all hover:-translate-y-0.5 flex flex-col gap-8"
            >
              <div className="flex items-center justify-between">
                <Linkedin className="w-5 h-5 text-[var(--accent)]" />
                <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--text)] transition-colors" />
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-[var(--text)]">
                  LinkedIn
                </p>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  Internships, recruiting, and direct messages.
                </p>
              </div>
            </a>

            <a
              href={PORTFOLIO_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 rounded-2xl border border-[var(--border)] bg-[var(--surface-glass)] backdrop-blur-sm hover:border-[var(--border-strong)] transition-all hover:-translate-y-0.5 flex flex-col gap-8"
            >
              <div className="flex items-center justify-between">
                <Github className="w-5 h-5 text-[var(--text)]" />
                <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--text)] transition-colors" />
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-[var(--text)]">
                  GitHub
                </p>
                <p className="mt-1 text-sm font-mono text-[var(--text-secondary)] truncate">
                  @{PORTFOLIO_CONFIG.githubUsername}
                </p>
              </div>
            </a>

            <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--surface-glass)] backdrop-blur-sm flex flex-col gap-8">
              <div className="flex items-center justify-between">
                <FileText className="w-5 h-5 text-[var(--accent)]" />
                <a
                  href={PORTFOLIO_CONFIG.resumeUrl}
                  download="Oasis_Acharya_Resume.pdf"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text)] transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  PDF
                </a>
              </div>
              <div className="flex items-end justify-between gap-3">
                <div>
                  <p className="font-display text-lg font-semibold text-[var(--text)]">
                    Resume
                  </p>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    Single-page A4 resume ready to download.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="text-xs font-semibold text-[var(--accent)] hover:underline cursor-pointer shrink-0"
                >
                  Preview
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[var(--border)] py-8">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <p>
            &copy; {new Date().getFullYear()} {PORTFOLIO_CONFIG.name}. Built with React, TypeScript &amp; Three.js.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={`mailto:${PORTFOLIO_CONFIG.email}`}
              className="hover:text-[var(--text)] transition-colors font-mono"
            >
              {PORTFOLIO_CONFIG.email}
            </a>
            <a
              href={PORTFOLIO_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--text)] transition-colors"
            >
              GitHub
            </a>
            <a
              href={PORTFOLIO_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--text)] transition-colors"
            >
              LinkedIn
            </a>
            <a href="#home" className="hover:text-[var(--text)] transition-colors">
              Back to top
            </a>
          </div>
        </div>
      </footer>
    </>
  );
};
