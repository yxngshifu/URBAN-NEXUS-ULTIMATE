import { useState } from 'react';
import { motion, useMotionValue, useSpring, MotionValue } from 'framer-motion';
import { SceneCard } from './SceneCard';

const CARD = 300;

interface IntelligenceCardProps {
  img: string;
  index: number;
  total: number;
  deckOpacity: MotionValue<number>;
}

export function IntelligenceCard({ img, index, total, deckOpacity }: IntelligenceCardProps) {
  const mid = (total - 1) / 2;
  // Diagonal deck: front (low index) = bottom-left, large & near.
  // back (high index) = top-right, small & far.
  const baseX = (index - mid) * 62;
  const baseY = (index - mid) * -16;
  const baseZ = -index * 55;
  const baseScale = 1.15 - index * 0.02;
  // Far cards read milkier / more glass — hovering one temporarily clears it up
  // and lifts it out of the deck.
  const baseFrost = Math.min(0.45, 0.08 + index * 0.018);

  const [hovered, setHovered] = useState(false);
  const frostValue = useMotionValue(baseFrost);
  const frost = useSpring(frostValue, { stiffness: 220, damping: 26 });

  return (
    <div
      className="absolute pointer-events-auto"
      style={{
        left: '50%',
        top: '50%',
        marginLeft: -CARD / 2,
        marginTop: -CARD / 2,
        transform: `translate3d(${baseX}px, ${baseY}px, ${baseZ}px)`,
        transformStyle: 'preserve-3d'
      }}>
      
      <motion.div
        className="cursor-pointer"
        style={{ opacity: deckOpacity, transformStyle: 'preserve-3d' }}
        animate={{
          scale: hovered ? baseScale * 2.14 : baseScale,
          y: hovered ? -6 : 0
        }}
        transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
        onHoverStart={() => {
          setHovered(true);
          frostValue.set(Math.max(0, baseFrost - 0.32));
        }}
        onHoverEnd={() => {
          setHovered(false);
          frostValue.set(baseFrost);
        }}>
        
        <SceneCard
          imageSrc={img}
          width={CARD}
          height={CARD}
          frost={frost}
          rounded="rounded-2xl" />
        
      </motion.div>
    </div>);

}
