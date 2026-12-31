/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'motion/react';
import { AmbientGrid3D } from './components/AmbientGrid3D';
import { ChapterRail } from './components/ChapterRail';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { GitHubSection } from './components/GitHubSection';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { ContactFooter } from './components/ContactFooter';
import { ResumeModal } from './components/ResumeModal';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      return localStorage.getItem('oasis-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [resumeOpen, setResumeOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('oasis-theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors duration-200">
        {/* Global GLSL Shader Particle Cinema + Scroll-Drawn Orbital Silk Ribbons */}
        <AmbientGrid3D theme={theme} />

        {/* Subtle radial edge vignette so text stays razor-sharp */}
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed inset-0 z-[1] transition-opacity duration-300 ${
            theme === 'dark'
              ? 'bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(9,9,11,0.34)_72%,rgba(9,9,11,0.72)_100%)]'
              : 'bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(248,249,251,0.35)_75%,rgba(248,249,251,0.72)_100%)]'
          }`}
        />

        {/* Whisper-thin scroll progress hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="pointer-events-none fixed top-0 left-0 right-0 h-[2px] bg-[var(--accent)] origin-left z-50"
        />

        {/* Minimalist right-edge film chapter rail */}
        <ChapterRail />

        <div className="relative z-10">
          <Navbar
            theme={theme}
            onToggleTheme={handleToggleTheme}
            onOpenResume={() => setResumeOpen(true)}
          />

          <main>
            <Hero onOpenResume={() => setResumeOpen(true)} />
            <About />
            <Projects />
            <GitHubSection />
            <Skills />
            <Experience />
            <ContactFooter onOpenResume={() => setResumeOpen(true)} />
          </main>
        </div>

        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}
