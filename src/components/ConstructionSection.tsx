import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { IntelligenceCard } from './IntelligenceCard';
import { PrincipleCard, Principle } from './PrincipleCard';

const INTELLIGENCE_IMAGES = [
'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80',
'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&q=80',
'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600&q=80',
'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80',
'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=600&q=80',
'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600&q=80',
'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=600&q=80',
'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=600&q=80',
'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=600&q=80',
'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=600&q=80',
'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&q=80',
'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80',
'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80',
'https://images.unsplash.com/photo-1486718448742-163732cd1544?w=600&q=80',
'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=600&q=80',
'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=600&q=80',
'https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?w=600&q=80',
'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80',
'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&q=80',
'https://images.unsplash.com/photo-1431576901776-e539bd916ba2?w=600&q=80',
'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80',
'https://images.unsplash.com/photo-1496307653780-42ee777d4833?w=600&q=80'];

const principles: Principle[] = [
{
  index: '01',
  title: 'Sustainability',
  body: 'Buildings with a regenerative impact on the environment — we use available technologies to keep our structures\' effects on the ecosystem to a minimum.'
},
{
  index: '02',
  title: 'Reliability',
  body: 'Efficient, strong and dependable buildings. Every project we take on is executed with the best materials and technology available to us.'
},
{
  index: '03',
  title: 'Excellence',
  body: 'Open-minded inquiry and design innovation, with a practice and process centered on creativity, humanity and purpose.'
}];


export function ConstructionSection() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end end']
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 28,
    restDelta: 0.001
  });

  // Phase 1 (0 -> ~0.5): the deck travels along its diagonal axis, picking up
  // directly where Vision's flythrough leaves off — far cards pulled toward
  // the viewer, near cards carried off-screen.
  const deckX = useTransform(progress, [0, 0.48], [620, -620]);
  const deckY = useTransform(progress, [0, 0.48], [-230, 230]);
  const deckZ = useTransform(progress, [0, 0.48], [-220, 220]);
  const deckOpacity = useTransform(progress, [0.36, 0.5], [1, 0]);

  // Cursor parallax: the deck also tilts and drifts toward the pointer,
  // layered on top of the scroll-driven travel above instead of sitting
  // on a purely static diagonal.
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springPointerX = useSpring(pointerX, { stiffness: 120, damping: 22 });
  const springPointerY = useSpring(pointerY, { stiffness: 120, damping: 22 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const parallaxX = useTransform(springPointerX, [-0.5, 0.5], [-46, 46]);
  const parallaxY = useTransform(springPointerY, [-0.5, 0.5], [-32, 32]);
  const parallaxRotateY = useTransform(springPointerX, [-0.5, 0.5], [9, -9]);
  const parallaxRotateX = useTransform(springPointerY, [-0.5, 0.5], [-6, 6]);

  const deckXCombined = useTransform(
    [deckX, parallaxX],
    ([dx, px]) => (dx as number) + (px as number)
  );
  const deckYCombined = useTransform(
    [deckY, parallaxY],
    ([dy, py]) => (dy as number) + (py as number)
  );
  const deckRotateY = useTransform(parallaxRotateY, (v) => -25 + v);
  const deckRotateX = useTransform(parallaxRotateX, (v) => -6 + v);

  // Phase 2 (~0.4 -> ~0.7): the deck dissolves into the legible section —
  // eyebrow, then heading, then the principles stagger in one by one.
  const eyebrowOpacity = useTransform(progress, [0.42, 0.52], [0, 1]);
  const headingOpacity = useTransform(progress, [0.46, 0.58], [0, 1]);
  const headingY = useTransform(progress, [0.46, 0.58], [24, 0]);

  return (
    <section
      ref={wrapperRef}
      id="intelligence"
      aria-labelledby="intelligence-heading"
      className="relative h-[360vh] ">
      
      <div
        className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}>
        
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            perspective: '1600px'
          }}>
          
          <motion.div
            className="absolute inset-0"
            style={{
              transformStyle: 'preserve-3d',
              x: deckXCombined,
              y: deckYCombined,
              z: deckZ,
              rotateY: deckRotateY,
              rotateX: deckRotateX
            }}>
            
            {INTELLIGENCE_IMAGES.map((img, i) =>
            <IntelligenceCard
              key={i}
              img={img}
              index={i}
              total={INTELLIGENCE_IMAGES.length}
              deckOpacity={deckOpacity} />

            )}
          </motion.div>
        </div>

        <div className="relative w-full px-6">
          <div className="mx-auto max-w-5xl">
            <motion.p
              style={{ opacity: eyebrowOpacity }}
              className="font-['Poppins'] text-[11px] uppercase tracking-nav text-muted">
              
             OUR LEGACY
            </motion.p>

            <motion.h2
              id="intelligence-heading"
              style={{ opacity: headingOpacity, y: headingY }}
              className="mt-8 max-w-2xl font-['Poppins'] text-[28px] font-light leading-[1.3] text-ink sm:text-[38px]">
              
              We design integrated buildings that provide a sense of belonging.
            </motion.h2>

            <div className="mt-16 grid gap-px border-t border-hairline sm:grid-cols-3 sm:border-t-0">
              {principles.map((item, i) =>
              <PrincipleCard key={item.index} item={item} index={i} progress={progress} />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>);

}
