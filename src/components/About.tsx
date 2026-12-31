import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'motion/react';

const MANIFESTO =
  'I build software, experiment with emerging technologies, and turn raw ideas into products people can actually use — exploring the intersection of engineering, artificial intelligence, and entrepreneurship.';

const FACTS = [
  { num: '01', label: 'Degree', value: 'B.Tech in Computer Science & Engineering' },
  { num: '02', label: 'Institution', value: 'BMS Institute of Technology and Management' },
  { num: '03', label: 'Origin', value: 'Nepal' },
  { num: '04', label: 'Focus', value: 'Full-stack software, AI tools & venture building' },
];

const RevealWord: React.FC<{
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}> = ({ word, progress, range }) => {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.26em] will-change-opacity">
      {word}
    </motion.span>
  );
};

export const About: React.FC = () => {
  const manifestoRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: manifestoRef,
    offset: ['start 0.85', 'end 0.42'],
  });

  const words = MANIFESTO.split(' ');

  return (
    <section id="about" className="py-24 sm:py-36 border-b border-[var(--border)]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="font-mono text-xs tracking-widest uppercase text-[var(--accent)] mb-8">
          02 / Manifesto
        </p>

        {/* Scroll-scrubbed word-by-word reveal statement */}
        <div ref={manifestoRef} className="max-w-5xl">
          <h2 className="font-display text-[clamp(1.85rem,4.1vw,3.45rem)] font-semibold leading-[1.22] tracking-[-0.028em] text-[var(--text)]">
            {words.map((word, i) => {
              const start = i / words.length;
              const end = Math.min(1, start + 1.8 / words.length);
              return (
                <RevealWord
                  key={`${word}-${i}`}
                  word={word}
                  progress={scrollYProgress}
                  range={[start, end]}
                />
              );
            })}
          </h2>
        </div>

        {/* Supporting human note + open numbered facts */}
        <div className="mt-16 pt-12 border-t border-[var(--border)] grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4 text-[15px] sm:text-base leading-[1.75] text-[var(--text-secondary)]">
            <p>
              Rather than stopping at tutorials, I learn by shipping — social
              platforms, local-first AI tools, productivity workspaces, and
              field-operations software.
            </p>
            <p>
              Hackathons and technical competitions push that habit under real
              constraints and sharpen how I think from first principles.
            </p>
          </div>

          <dl className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
            {FACTS.map((fact) => (
              <div key={fact.label} className="border-t border-[var(--border)] pt-4">
                <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
                  <dt className="uppercase tracking-wider">{fact.label}</dt>
                  <span>{fact.num}</span>
                </div>
                <dd className="mt-2 font-display text-base sm:text-lg font-medium text-[var(--text)] leading-snug">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};
