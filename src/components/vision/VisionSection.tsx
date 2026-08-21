import React, { useMemo, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { industries } from '../../data/industries';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import { useViewportSize } from '../../hooks/useViewportSize';
import { clamp, interpolate, Keyframe, seeded } from '../../utils/math';
import { RingCard } from './RingCard';

/** How far the ring rotates across the whole section, in full turns. */
const TURNS = 1.25;

/** Ring radius in px across scroll progress — the "zoom" of the wheel. */
const RADIUS_FRAMES: Keyframe[] = [
[0, 1750],
[0.16, 1600],
[0.46, 430],
[0.6, 430],
[0.86, 1450],
[1, 1750]];

/**
 * Responsive scale for the ring, keyed by viewport width. Interpolated
 * continuously instead of snapping between a couple of fixed breakpoints,
 * so the ring fills small screens just as completely as it fills large ones.
 */
const SCALE_FRAMES: Keyframe[] = [
[320, 0.92],
[768, 0.96],
[1280, 1]];


export function VisionSection() {
  
  const trackRef = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress(trackRef);
  const { width, height } = useViewportSize();

  const count = industries.length;

  const { cards, activeIndex } = useMemo(() => {
    const scale = clamp(interpolate(width, SCALE_FRAMES), 0.92, 1);
    const radius = interpolate(progress, RADIUS_FRAMES) * scale;
    const zoom = clamp((radius / scale - 430) / (1750 - 430), 0, 1);

    const focusY = height * (0.3 + 0.26 * zoom);
    const cx = width / 2;
    const cy = focusY + radius;

    const rotation = progress * 360 * TURNS;
    const step = 360 / count;

    const items = industries.map((industry, index) => {
      const angle = -90 + index * step + rotation;
      const rad = angle * Math.PI / 180;
      const wobble = seeded(index);
      const wobbleB = seeded(index + 41);

      return {
        key: industry.label,
        label: industry.label,
        image: industry.image,
        x: cx + radius * Math.cos(rad),
        y: cy + radius * Math.sin(rad),
        rotate: angle + 90 + (wobble - 0.5) * 16,
        tiltX: (wobble - 0.5) * 22,
        tiltY: (wobbleB - 0.5) * 30,
        scale: clamp(radius / scale / 1600 * scale, 0.24, 1.05)
      };
    });

    const rawActive = Math.round(-rotation / step);
    const active = (rawActive % count + count) % count;

    return { cards: items, activeIndex: active };
  }, [progress, width, height, count]);

  const activeLabel = industries[activeIndex].label;

  return (
    <section id="vision" ref={trackRef} className="relative h-[900vh] w-full">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="absolute inset-0" aria-hidden="true">
          {cards.map((card, index) =>
          <RingCard
            key={card.key}
            label={card.label}
            image={card.image}
            x={card.x}
            y={card.y}
            rotate={card.rotate}
            tiltX={card.tiltX}
            tiltY={card.tiltY}
            scale={card.scale}
            active={index === activeIndex} />

          )}
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-[6vh] flex flex-col items-center gap-2 px-6 text-center">
          <p className="font-['Poppins'] text-lg font-light text-muted sm:text-xl">
            Urban Nexus Is changing the way cities are designed, built, and operated.
          </p>
          <div className="relative h-9 sm:h-10">
            <AnimatePresence mode="wait" initial={false}>
              <motion.h2
                key={activeLabel}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{
                  duration: 0.22,
                  ease: [0.23, 1, 0.32, 1]
                }}
                className="whitespace-nowrap font-['Poppins'] text-2xl font-normal text-ink sm:text-[28px]"
                aria-live="polite">
                
                {activeLabel}
              </motion.h2>
            </AnimatePresence>
          </div>
        </div>

        <div
          className="pointer-events-none absolute right-6 top-1/2 h-40 w-px -translate-y-1/2 bg-hairline"
          aria-hidden="true">
          
          <div
            className="absolute left-1/2 h-8 w-px -translate-x-1/2 bg-ink/60"
            style={{ top: `${progress * (100 - 20)}%` }} />
          
        </div>
      </div>
    </section>);

}