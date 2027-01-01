import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Github,
  Linkedin,
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';
import { TiltCard } from './TiltCard';

interface HeroProps {
  onOpenResume: () => void;
}

const FILMSTRIP_ROW_A = [
  {
    title: 'Campusly',
    host: 'campusly-tsi.vercel.app',
    img: '/assets/screenshots/campusly.jpg',
    href: 'https://campusly-tsi.vercel.app',
  },
  {
    title: 'Polymath OS',
    host: 'project-polymath.vercel.app',
    img: '/assets/screenshots/polymath.jpg',
    href: 'https://project-polymath.vercel.app/',
  },
  {
    title: 'Lincoln DCR',
    host: 'testlincoln.netlify.app',
    img: '/assets/screenshots/lincoln.jpg',
    href: 'https://testlincoln.netlify.app/',
  },
  {
    title: 'Campusly Commons',
    host: 'the-campusly.vercel.app',
    img: '/assets/screenshots/thecampusly.jpg',
    href: 'https://the-campusly.vercel.app/',
  },
];

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const heroRef = useRef<HTMLElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const nameLeftX = useTransform(scrollYProgress, [0, 1], [0, -84]);
  const nameRightX = useTransform(scrollYProgress, [0, 1], [0, 84]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 68]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 0.93]);
  const introOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0.16]);

  const { scrollYProgress: stripProgress } = useScroll({
    target: stripRef,
    offset: ['start end', 'end start'],
  });
  const stripX = useTransform(stripProgress, [0, 1], [36, -150]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Safe fallback
    }
  };

  return (
    <section ref={heroRef} id="home" className="relative pt-10 pb-16 sm:pt-14 sm:pb-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Top quiet editorial index bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[var(--border)] text-[11px] sm:text-xs font-mono tracking-[0.06em] uppercase text-[var(--text-secondary)]"
        >
          <span className="flex items-center gap-2.5">
            <span className="inline-block w-2 h-2 bg-[var(--accent)]" aria-hidden="true" />
            <span>B.Tech CSE · {PORTFOLIO_CONFIG.institutionShort} · From Nepal</span>
          </span>
          <div className="flex flex-wrap items-center gap-5 normal-case tracking-normal">
            <button
              type="button"
              onClick={handleCopyEmail}
              data-cursor={copied ? 'copied' : 'copy'}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text)] hover:text-[var(--accent)] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[var(--accent)]" />
                  Copied
                </>
              ) : (
                <>
                  {PORTFOLIO_CONFIG.email}
                  <Copy className="w-3 h-3 opacity-60" />
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Authored Editorial Split: Geometric Grotesk + Instrument Serif Italic + Framed Portrait */}
        <div className="relative mt-8 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-end">
          <div className="lg:col-span-8 relative z-10">
            <div className="overflow-x-clip">
              <motion.h1
                style={{ x: nameLeftX }}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="font-display font-bold uppercase tracking-[-0.045em] leading-[0.86] text-[clamp(3.6rem,10.2vw,9rem)] text-[var(--text)] will-change-transform"
              >
                Oasis
              </motion.h1>
              <motion.div
                style={{ x: nameRightX }}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-baseline gap-4 sm:gap-6 sm:pl-[6%] will-change-transform"
              >
                <span className="font-[family-name:var(--font-serif)] italic font-normal tracking-[-0.02em] leading-[0.88] text-[clamp(4rem,11.2vw,9.8rem)] text-[var(--accent)]">
                  Acharya
                </span>
                <span className="hidden sm:inline-block font-mono text-xs text-[var(--text-muted)] tracking-widest uppercase">
                  — Vol. 26
                </span>
              </motion.div>
            </div>

            <motion.div
              style={{ opacity: introOpacity }}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 sm:mt-11 max-w-xl border-t border-[var(--border)] pt-6"
            >
              <p className="font-display text-xl sm:text-2xl font-medium leading-[1.3] text-[var(--text)]">
                I turn ideas into{' '}
                <span className="font-[family-name:var(--font-serif)] italic text-[1.18em] font-normal">
                  working things
                </span>{' '}
                people can use.
              </p>
              <p className="mt-3 text-[15px] sm:text-base leading-[1.7] text-[var(--text-secondary)]">
                {PORTFOLIO_CONFIG.subheadline}
              </p>

              {/* Crisp sharp architectural action bar */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2.5 px-6 py-3 bg-[var(--text)] text-[var(--bg)] text-xs font-mono uppercase tracking-[0.08em] font-semibold hover:bg-[var(--accent)] hover:text-[#faf8f4] transition-colors whitespace-nowrap shrink-0"
                >
                  Watch the Reel
                  <ArrowDown className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={onOpenResume}
                  data-cursor="resume"
                  className="inline-flex items-center gap-2 px-5 py-3 border border-[var(--border-strong)] bg-[var(--surface-glass)] backdrop-blur-sm text-[var(--text)] text-xs font-mono uppercase tracking-[0.08em] font-medium hover:border-[var(--text)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <FileText className="w-3.5 h-3.5 text-[var(--accent)]" />
                  Resume
                </button>
                <a
                  href={PORTFOLIO_CONFIG.resumeUrl}
                  download="Oasis_Acharya_Resume.pdf"
                  data-cursor="resume"
                  aria-label="Download resume PDF"
                  className="inline-flex items-center justify-center w-10 h-10 border border-[var(--border-strong)] bg-[var(--surface-glass)] backdrop-blur-sm text-[var(--text)] hover:border-[var(--text)] transition-colors shrink-0"
                >
                  <Download className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-6 text-xs font-mono uppercase tracking-[0.06em] text-[var(--text-secondary)]">
                <a
                  href={PORTFOLIO_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  GitHub
                  <ArrowUpRight className="w-3 h-3 opacity-60" />
                </a>
                <a
                  href={PORTFOLIO_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[var(--accent)] transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  LinkedIn
                  <ArrowUpRight className="w-3 h-3 opacity-60" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right: Editorial Contact-Sheet Portrait with architectural corner ticks */}
          <motion.div
            style={{ y: portraitY, scale: portraitScale }}
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 flex justify-center lg:justify-end relative z-20 will-change-transform"
          >
            <TiltCard maxTilt={6} className="w-full max-w-[348px]">
              <div
                data-cursor="media"
                data-cursor-label="OASIS"
                className="relative p-2 border border-[var(--border-strong)] bg-[var(--surface-glass)] backdrop-blur-sm"
              >
                {/* Swiss registration corner ticks */}
                <span aria-hidden="true" className="absolute -top-1.5 -left-1.5 w-3 h-3 border-t-2 border-l-2 border-[var(--accent)]" />
                <span aria-hidden="true" className="absolute -top-1.5 -right-1.5 w-3 h-3 border-t-2 border-r-2 border-[var(--accent)]" />
                <span aria-hidden="true" className="absolute -bottom-1.5 -left-1.5 w-3 h-3 border-b-2 border-l-2 border-[var(--accent)]" />
                <span aria-hidden="true" className="absolute -bottom-1.5 -right-1.5 w-3 h-3 border-b-2 border-r-2 border-[var(--accent)]" />

                <div className="relative overflow-hidden aspect-[3/4] bg-[var(--surface)]">
                  <img
                    src={PORTFOLIO_CONFIG.defaultPortrait}
                    alt="Oasis Acharya"
                    className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="pt-2.5 px-1 pb-0.5 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.1em] text-[var(--text-muted)]">
                  <span>FIG. 01 — PORTRAIT</span>
                  <span className="text-[var(--text)]">BMSIT / 26</span>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>

      {/* Kinetic Counter-Scrolling Live Product Contact Sheet */}
      <div
        ref={stripRef}
        data-cursor="reel"
        className="mt-20 sm:mt-24 overflow-hidden border-y border-[var(--border)] py-7"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 mb-5 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.1em] text-[var(--text-muted)]">
          <span>Contact Sheet — Live Shipped Captures</span>
          <span className="text-[var(--accent)]">Scroll to scrub &rarr;</span>
        </div>

        <motion.div
          style={{ x: stripX }}
          className="flex gap-6 px-5 sm:px-8 w-max will-change-transform"
        >
          {FILMSTRIP_ROW_A.map((item, idx) => (
            <a
              key={item.title}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="view"
              data-cursor-label="OPEN ↗"
              className="group w-[300px] sm:w-[390px] shrink-0 border border-[var(--border)] bg-[var(--surface-glass)] backdrop-blur-sm overflow-hidden hover:border-[var(--text)] transition-colors duration-200"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[var(--surface-subtle)]">
                <img
                  src={item.img}
                  alt={`${item.title} live screenshot`}
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
              </div>
              <div className="px-4 py-3 border-t border-[var(--border)] flex items-center justify-between gap-3">
                <div className="min-w-0 flex items-baseline gap-2.5">
                  <span className="font-mono text-[10px] text-[var(--accent)]">
                    0{idx + 1}
                  </span>
                  <p className="font-display text-sm font-semibold text-[var(--text)] truncate">
                    {item.title}
                  </p>
                </div>
                <span className="font-mono text-[10px] text-[var(--text-muted)] truncate">
                  {item.host}
                </span>
              </div>
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
