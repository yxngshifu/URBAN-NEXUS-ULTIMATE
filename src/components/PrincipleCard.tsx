import { motion, useTransform, MotionValue } from 'framer-motion';

export interface Principle {
  index: string;
  title: string;
  body: string;
}

interface PrincipleCardProps {
  item: Principle;
  index: number;
  progress: MotionValue<number>;
}

export function PrincipleCard({ item, index, progress }: PrincipleCardProps) {
  const start = 0.56 + index * 0.04;
  const end = start + 0.14;
  const opacity = useTransform(progress, [start, end], [0, 1]);
  const y = useTransform(progress, [start, end], [20, 0]);

  return (
    <motion.article
      style={{ opacity, y }}
      className="flex flex-col border-b border-hairline py-8 sm:border-b-0 sm:border-t sm:pr-10">
      
      <span className="font-['Poppins'] text-[11px] tracking-nav text-muted">
        {item.index}
      </span>
      <h3 className="mt-5 font-['Poppins'] text-lg font-normal text-ink">
        {item.title}
      </h3>
      <p className="mt-3 font-['Poppins'] text-sm font-light leading-relaxed text-muted">
        {item.body}
      </p>
    </motion.article>);

}
