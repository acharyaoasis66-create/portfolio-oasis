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

  const nameLeftX = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const nameRightX = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const introOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0.15]);

  const { scrollYProgress: stripProgress } = useScroll({
    target: stripRef,
    offset: ['start end', 'end start'],
  });
  const stripX = useTransform(stripProgress, [0, 1], [40, -140]);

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
        {/* Top quiet editorial meta strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[var(--border)] text-xs sm:text-[13px] text-[var(--text-secondary)]"
        >
          <span className="font-mono tracking-wide text-[var(--accent)]">
            B.TECH CSE · {PORTFOLIO_CONFIG.institutionShort.toUpperCase()} · FROM NEPAL
          </span>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={`mailto:${PORTFOLIO_CONFIG.email}`}
              className="hover:text-[var(--text)] transition-colors font-mono"
            >
              {PORTFOLIO_CONFIG.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex items-center gap-1 text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[var(--accent)]" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Monumental Layered Typography + Real Portrait Stage */}
        <div className="relative mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-end">
          {/* Left: Giant architectural split wordmark & manifesto */}
          <div className="lg:col-span-8 relative z-10">
            <div className="overflow-x-clip">
              <motion.h1
                style={{ x: nameLeftX }}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="font-display font-bold uppercase tracking-[-0.045em] leading-[0.88] text-[clamp(3.4rem,9.8vw,8.6rem)] text-[var(--text)] will-change-transform"
              >
                Oasis
              </motion.h1>
              <motion.div
                style={{ x: nameRightX }}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="font-display font-bold uppercase tracking-[-0.045em] leading-[0.9] text-[clamp(3.4rem,9.8vw,8.6rem)] text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] via-[#93c5fd] to-[var(--text)] will-change-transform sm:pl-[8%]"
              >
                Acharya
              </motion.div>
            </div>

            <motion.div
              style={{ opacity: introOpacity }}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 sm:mt-10 max-w-xl"
            >
              <p className="font-display text-xl sm:text-2xl font-medium leading-[1.32] text-[var(--text)]">
                {PORTFOLIO_CONFIG.headline}
              </p>
              <p className="mt-3 text-[15px] sm:text-base leading-[1.7] text-[var(--text-secondary)]">
                {PORTFOLIO_CONFIG.subheadline}
              </p>

              {/* Action bar */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[var(--text)] text-[var(--bg)] text-sm font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
                >
                  Watch the Reel
                  <ArrowDown className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[var(--border-strong)] bg-[var(--surface-glass)] backdrop-blur-sm text-[var(--text)] text-sm font-medium hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <FileText className="w-4 h-4 text-[var(--accent)]" />
                  Resume
                </button>
                <a
                  href={PORTFOLIO_CONFIG.resumeUrl}
                  download="Oasis_Acharya_Resume.pdf"
                  aria-label="Download resume PDF"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[var(--border-strong)] bg-[var(--surface-glass)] backdrop-blur-sm text-[var(--text)] hover:bg-[var(--surface-subtle)] transition-colors shrink-0"
                >
                  <Download className="w-4 h-4" />
                </a>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-6 text-sm text-[var(--text-secondary)]">
                <a
                  href={PORTFOLIO_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[var(--text)] transition-colors"
                >
                  <Github className="w-4 h-4" />
                  GitHub
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </a>
                <a
                  href={PORTFOLIO_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[var(--text)] transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right: Tall sculptural portrait floating in layered depth */}
          <motion.div
            style={{ y: portraitY, scale: portraitScale }}
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 flex justify-center lg:justify-end relative z-20 will-change-transform"
          >
            <TiltCard maxTilt={6} className="w-full max-w-[340px]">
              <div className="relative rounded-[1.75rem] overflow-hidden border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl aspect-[3/4]">
                <img
                  src={PORTFOLIO_CONFIG.defaultPortrait}
                  alt="Oasis Acharya"
                  className="w-full h-full object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3">
                  <div>
                    <p className="font-display text-base font-semibold text-white leading-tight">
                      Oasis Acharya
                    </p>
                    <p className="text-[11px] font-mono text-zinc-300 mt-0.5 tracking-wide">
                      SOFTWARE · AI · PRODUCT
                    </p>
                  </div>
                  <span className="font-mono text-[10px] text-blue-300">
                    2026
                  </span>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>

      {/* Kinetic Counter-Scrolling Live Product Filmstrip */}
      <div
        ref={stripRef}
        className="mt-20 sm:mt-24 overflow-hidden border-y border-[var(--border)] py-6"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 mb-4 flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
          <span>LIVE SHIPPED CAPTURES</span>
          <span>SCROLL TO SCRUB &rarr;</span>
        </div>

        <motion.div
          style={{ x: stripX }}
          className="flex gap-5 px-5 sm:px-8 w-max will-change-transform"
        >
          {FILMSTRIP_ROW_A.map((item) => (
            <a
              key={item.title}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group w-[290px] sm:w-[380px] shrink-0 rounded-2xl border border-[var(--border)] bg-[var(--surface-glass)] backdrop-blur-sm overflow-hidden hover:border-[var(--border-strong)] transition-all duration-300"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[var(--surface-subtle)]">
                <img
                  src={item.img}
                  alt={`${item.title} live screenshot`}
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
              </div>
              <div className="px-4 py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-display text-sm font-semibold text-[var(--text)] truncate">
                    {item.title}
                  </p>
                  <p className="font-mono text-[11px] text-[var(--text-muted)] truncate">
                    {item.host}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors shrink-0" />
              </div>
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
