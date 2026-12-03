import { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';

function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

function wrap(min, max, v) {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
}

const BASE_SPRING = { type: 'spring', stiffness: 300, damping: 30, mass: 1 };
const TAP_SPRING  = { type: 'spring', stiffness: 450, damping: 18, mass: 1 };

export function FocusRail({
  items,
  initialIndex = 0,
  loop = true,
  autoPlay = false,
  interval = 4000,
  className,
}) {
  const [active, setActive]         = useState(initialIndex);
  const [isHovering, setIsHovering] = useState(false);
  const [xStep, setXStep]           = useState(450);
  const lastWheelTime               = useRef(0);

  const count       = items.length;
  const activeIndex = wrap(0, count, active);
  const activeItem  = items[activeIndex];

  // Responsive card x-spacing based on landscape card width
  useEffect(() => {
    const update = () => setXStep(window.innerWidth < 768 ? 300 : 460);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const handlePrev = useCallback(() => {
    if (!loop && active === 0) return;
    setActive((p) => p - 1);
  }, [loop, active]);

  const handleNext = useCallback(() => {
    if (!loop && active === count - 1) return;
    setActive((p) => p + 1);
  }, [loop, active, count]);

  const onWheel = useCallback((e) => {
    const now = Date.now();
    if (now - lastWheelTime.current < 400) return;
    const isHorizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
    const delta = isHorizontal ? e.deltaX : e.deltaY;
    if (Math.abs(delta) > 20) {
      delta > 0 ? handleNext() : handlePrev();
      lastWheelTime.current = now;
    }
  }, [handleNext, handlePrev]);

  useEffect(() => {
    if (!autoPlay || isHovering) return;
    const timer = setInterval(handleNext, interval);
    return () => clearInterval(timer);
  }, [autoPlay, isHovering, handleNext, interval]);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft')  handlePrev();
    if (e.key === 'ArrowRight') handleNext();
  };

  const onDragEnd = (_e, { offset, velocity }) => {
    const power = Math.abs(offset.x) * velocity.x;
    if (power < -10000) handleNext();
    else if (power > 10000) handlePrev();
  };

  return (
    <div
      className={cn(
        'group relative flex w-full flex-col overflow-hidden outline-none select-none',
        className
      )}
      style={{ minHeight: '640px', background: 'var(--rail-bg)', color: 'var(--tx)' }}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onWheel={onWheel}
    >
      {/* Dynamic blurred ambience */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={`bg-${activeItem.id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="absolute inset-0"
          >
            <img
              src={activeItem.imageSrc}
              alt=""
              aria-hidden="true"
              width={1200}
              height={675}
              className="h-full w-full object-cover blur-3xl saturate-200"
            />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, var(--rail-bg), color-mix(in srgb, var(--rail-bg) 60%, transparent), transparent)' }} />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Content */}
      {/* Spacing is inline: the global "* { margin: 0; padding: 0 }" reset in index.css overrides Tailwind's m-/p- utilities. */}
      <div className="relative z-10 flex flex-1 flex-col justify-center" style={{ gap: 32, padding: '48px 0 56px' }}>

        {/* ── Rail row: [← arrow] [3-D landscape cards] [→ arrow] ── */}
        <div className="relative flex w-full items-center">

          {/* Left arrow */}
          <button
            onClick={handlePrev}
            aria-label="Previous project"
            className="absolute left-4 md:left-8 z-30 flex items-center justify-center w-14 h-14 rounded-full border backdrop-blur-md transition-all duration-300 hover:scale-110 active:scale-95"
            style={{ background: 'var(--arrow-bg)', borderColor: 'var(--arrow-brd)', color: 'var(--arrow-fg)' }}
            onMouseEnter={(e) => { e.currentTarget.style.background = '#fe2d2d'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = '#fe2d2d'; e.currentTarget.style.boxShadow = '0 0 20px rgba(254,45,45,0.5)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--arrow-bg)'; e.currentTarget.style.color = 'var(--arrow-fg)'; e.currentTarget.style.borderColor = 'var(--arrow-brd)'; e.currentTarget.style.boxShadow = 'none'; }}
          >
            <ChevronLeft className="h-7 w-7" />
          </button>

          {/* 3-D landscape rail */}
          <motion.div
            className="relative flex w-full items-center justify-center cursor-grab active:cursor-grabbing"
            style={{ perspective: '1200px', height: '290px', maxWidth: 1152, margin: '0 auto' }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={onDragEnd}
          >
            {[-2, -1, 0, 1, 2].map((offset) => {
              const absIndex = active + offset;
              const index    = wrap(0, count, absIndex);
              const item     = items[index];

              if (!loop && (absIndex < 0 || absIndex >= count)) return null;

              const isCenter  = offset === 0;
              const dist      = Math.abs(offset);
              const opacity   = isCenter ? 1 : Math.max(0.08, 1 - dist * 0.52);

              return (
                <motion.div
                  key={absIndex}
                  className={cn(
                    'absolute rounded-2xl border-t shadow-2xl overflow-hidden',
                    isCenter ? 'z-20' : 'z-10'
                  )}
                  style={{
                    /* landscape 16:9, shrinks to fit narrow phones */
                    width: 'min(420px, calc(100vw - 40px))',
                    aspectRatio: '16 / 9',
                    transformStyle: 'preserve-3d',
                    background: 'var(--shot-bg)',
                    borderTopColor: 'var(--line)',
                  }}
                  initial={false}
                  animate={{
                    x:       offset * xStep,
                    z:       -dist * 160,
                    scale:   isCenter ? 1 : 0.80,
                    rotateY: offset * -18,
                    opacity,
                    filter:  `blur(${isCenter ? 0 : dist * 5}px) brightness(${isCenter ? 1 : 0.42})`,
                  }}
                  transition={{ scale: TAP_SPRING, default: BASE_SPRING }}
                  onClick={() => { if (offset !== 0) setActive((p) => p + offset); }}
                >
                  <img
                    src={item.imageSrc}
                    alt={`${item.title} — ${item.meta}`}
                    width={1200}
                    height={675}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover pointer-events-none"
                  />
                  {/* subtle top sheen */}
                  <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />
                </motion.div>
              );
            })}
          </motion.div>

          {/* Right arrow */}
          <button
            onClick={handleNext}
            aria-label="Next project"
            className="absolute right-4 md:right-8 z-30 flex items-center justify-center w-14 h-14 rounded-full border backdrop-blur-md transition-all duration-300 hover:scale-110 active:scale-95"
            style={{ background: 'var(--arrow-bg)', borderColor: 'var(--arrow-brd)', color: 'var(--arrow-fg)' }}
            onMouseEnter={(e) => { e.currentTarget.style.background = '#fe2d2d'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = '#fe2d2d'; e.currentTarget.style.boxShadow = '0 0 20px rgba(254,45,45,0.5)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--arrow-bg)'; e.currentTarget.style.color = 'var(--arrow-fg)'; e.currentTarget.style.borderColor = 'var(--arrow-brd)'; e.currentTarget.style.boxShadow = 'none'; }}
          >
            <ChevronRight className="h-7 w-7" />
          </button>
        </div>

        {/* ── Project info + Explore button, centred under the active card ── */}
        <div
          className="flex flex-col items-center text-center"
          style={{ width: '100%', maxWidth: 720, margin: '0 auto', padding: '0 24px', gap: 26 }}
        >
          <div style={{ minHeight: 168, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', width: '100%' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0,  filter: 'blur(0px)' }}
                exit={  { opacity: 0, y: -12, filter: 'blur(4px)' }}
                transition={{ duration: 0.3 }}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
              >
                {activeItem.meta && (
                  <span
                    className="text-xs font-semibold uppercase tracking-widest"
                    style={{ color: 'var(--ac)', fontFamily: "'JetBrains Mono', 'JetBrains Mono Fallback', monospace", marginBottom: 10, display: 'block' }}
                  >
                    {activeItem.meta}
                  </span>
                )}
                <h2 className="text-3xl font-bold tracking-tight md:text-4xl" style={{ marginBottom: 12, color: 'var(--tx)' }}>
                  {activeItem.title}
                </h2>
                {activeItem.description && (
                  <p className="leading-relaxed" style={{ color: 'var(--txM)', maxWidth: 640, fontSize: 15.5 }}>
                    {activeItem.description}
                  </p>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Explore button: stable mount, href updates silently */}
          {activeItem.href && (
            <a
              href={activeItem.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex shrink-0 items-center gap-3 rounded-xl text-white transition-all hover:-translate-y-1 active:scale-95"
              style={{
                background: '#fe2d2d',
                boxShadow: '0 8px 32px rgba(254,45,45,0.4)',
                fontFamily: "'Sora', 'Sora Fallback', sans-serif",
                fontWeight: 700,
                fontSize: '1.05rem',
                padding: '16px 42px',
                letterSpacing: '-0.01em',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 16px 52px rgba(254,45,45,0.6)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '0 8px 32px rgba(254,45,45,0.4)'; }}
            >
              Explore<span className="hidden md:inline">{activeItem.title}</span>
              <ArrowUpRight
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                size={20}
              />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
