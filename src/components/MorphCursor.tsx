import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

type CursorVariant =
  | 'default'
  | 'link'
  | 'view'
  | 'copy'
  | 'copied'
  | 'resume'
  | 'reel'
  | 'text'
  | 'media';

/**
 * Tactile, editorial-grade morphing cursor for desktop fine-pointer devices.
 * Uses mix-blend-difference inversion so it stays razor-sharp over both dark
 * backgrounds and bright live app screenshots — zero neon/AI glow clichés.
 */
export const MorphCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [customLabel, setCustomLabel] = useState<string>('');

  const mouseX = useMotionValue(-120);
  const mouseY = useMotionValue(-120);

  // Instant inner pin + liquid spring body
  const springX = useSpring(mouseX, { stiffness: 460, damping: 34, mass: 0.55 });
  const springY = useSpring(mouseY, { stiffness: 460, damping: 34, mass: 0.55 });
  const dotX = useSpring(mouseX, { stiffness: 1200, damping: 50, mass: 0.2 });
  const dotY = useSpring(mouseY, { stiffness: 1200, damping: 50, mass: 0.2 });

  const lastAngleRef = useRef(0);
  const stretchScale = useMotionValue(1);
  const rotateDeg = useMotionValue(0);
  const smoothStretch = useSpring(stretchScale, { stiffness: 320, damping: 24 });

  useEffect(() => {
    const finePointer =
      window.matchMedia?.('(pointer: fine)').matches &&
      !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer) return;

    setEnabled(true);
    document.documentElement.classList.add('has-morph-cursor');

    let prevX = -120;
    let prevY = -120;
    let settleTimer: number | null = null;

    const resolveTarget = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        setVariant('default');
        setCustomLabel('');
        return;
      }

      const explicit = target.closest('[data-cursor]') as HTMLElement | null;
      if (explicit) {
        const mode = explicit.dataset.cursor as CursorVariant | undefined;
        const label = explicit.dataset.cursorLabel || '';
        setCustomLabel(label);
        if (mode === 'view' || mode === 'copy' || mode === 'copied' || mode === 'resume' || mode === 'reel' || mode === 'media' || mode === 'link') {
          setVariant(mode);
          return;
        }
      }

      if (target.closest('a, button, [role="tab"], input, textarea, select')) {
        setVariant('link');
        setCustomLabel('');
        return;
      }

      if (target.closest('p, li, blockquote, dd, dt')) {
        setVariant('text');
        setCustomLabel('');
        return;
      }

      setVariant('default');
      setCustomLabel('');
    };

    const onMove = (e: MouseEvent) => {
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;

      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const speed = Math.hypot(dx, dy);
      if (speed > 4) {
        const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
        lastAngleRef.current = angle;
        rotateDeg.set(angle);
        stretchScale.set(Math.min(1.42, 1 + speed / 110));
      }

      if (settleTimer) window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(() => {
        stretchScale.set(1);
      }, 65);

      resolveTarget(e.target);
    };

    const onOver = (e: MouseEvent) => resolveTarget(e.target);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      if (settleTimer) window.clearTimeout(settleTimer);
      document.documentElement.classList.remove('has-morph-cursor');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [mouseX, mouseY, rotateDeg, stretchScale]);

  if (!enabled) return null;

  const isPillLabel =
    variant === 'view' ||
    variant === 'copy' ||
    variant === 'copied' ||
    variant === 'resume' ||
    variant === 'reel' ||
    variant === 'media';

  const labelText =
    customLabel ||
    (variant === 'view'
      ? 'OPEN'
      : variant === 'copy'
      ? 'COPY'
      : variant === 'copied'
      ? 'COPIED'
      : variant === 'resume'
      ? 'PDF ↗'
      : variant === 'reel'
      ? '← →'
      : variant === 'media'
      ? 'VIEW'
      : '');

  const circleSize = labelText.length > 6 ? 108 : 82;

  const dims =
    variant === 'text'
      ? { width: 2, height: 28, radius: 1 }
      : variant === 'view' || variant === 'media'
      ? { width: circleSize, height: circleSize, radius: 999 }
      : variant === 'reel'
      ? { width: 72, height: 36, radius: 999 }
      : variant === 'copy' || variant === 'copied' || variant === 'resume'
      ? { width: 76, height: 34, radius: 999 }
      : variant === 'link'
      ? { width: 46, height: 46, radius: 999 }
      : { width: 30, height: 30, radius: 999 };

  const shouldStretch = variant === 'default' && !pressed;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] mix-blend-difference"
      style={{ opacity: visible ? 1 : 0, transition: 'opacity 180ms ease' }}
    >
      {/* Morphing main shell */}
      <motion.div
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
          scaleX: shouldStretch ? smoothStretch : pressed ? 0.86 : 1,
          scaleY: pressed ? 0.86 : 1,
          rotate: shouldStretch ? rotateDeg : 0,
        }}
        animate={{
          width: dims.width,
          height: dims.height,
          borderRadius: dims.radius,
          backgroundColor: isPillLabel
            ? '#ffffff'
            : variant === 'text'
            ? '#ffffff'
            : 'rgba(255,255,255,0)',
          borderWidth: variant === 'text' || isPillLabel ? 0 : 1.25,
          borderColor:
            variant === 'link' ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.6)',
        }}
        transition={{
          type: 'spring',
          stiffness: 420,
          damping: 30,
          mass: 0.45,
        }}
        className="fixed top-0 left-0 flex items-center justify-center border-solid"
      >
        {isPillLabel && (
          <motion.span
            key={labelText}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.16 }}
            className="font-mono text-[10px] font-semibold tracking-[0.14em] text-black select-none whitespace-nowrap"
          >
            {labelText}
          </motion.span>
        )}
      </motion.div>

      {/* Precision inner center pin */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isPillLabel || variant === 'text' ? 0 : pressed ? 1.8 : 1,
          opacity: isPillLabel || variant === 'text' ? 0 : 1,
        }}
        transition={{ duration: 0.14 }}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-white"
      />
    </div>
  );
};
