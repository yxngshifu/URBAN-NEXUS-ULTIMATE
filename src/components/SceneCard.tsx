import { motion, MotionValue } from 'framer-motion';

export interface SceneCardProps {
  imageSrc: string;
  width: number;
  height: number;
  /** Animated white frost overlay opacity (0 = clear photo, 1 = milky glass). */
  frost?: MotionValue<number> | number;
  /** Static image opacity. */
  imageOpacity?: number;
  rounded?: string;
}

export function SceneCard({
  imageSrc,
  width,
  height,
  frost = 0,
  imageOpacity = 1,
  rounded = 'rounded-[14px]'
}: SceneCardProps) {
  return (
    <div
      className={`relative overflow-hidden shadow-xl ${rounded}`}
      style={{
        width,
        height,
        backfaceVisibility: 'hidden'
      }}>
      
      <img
        src={imageSrc}
        alt=""
        className="w-full h-full object-cover"
        style={{
          opacity: imageOpacity
        }}
        draggable={false} />
      

      {/* Frosted-glass milk layer (animated for the flythrough panels) */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundColor: 'rgba(244,246,249,1)',
          opacity: frost
        }} />
      

      {/* Top-left specular sheen */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
          'linear-gradient(135deg, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.12) 35%, transparent 65%)'
        }} />
      

      {/* Subtle edge */}
      <div
        className={`absolute inset-0 pointer-events-none ${rounded}`}
        style={{
          boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.35)'
        }} />
      
    </div>);

}
