import React, { memo } from 'react';

type RingCardProps = {
  label: string;
  image: string;
  x: number;
  y: number;
  rotate: number;
  tiltX: number;
  tiltY: number;
  scale: number;
  active: boolean;
};

const BASE_WIDTH = 210;
const BASE_HEIGHT = 280;

function RingCardBase({
  label,
  image,
  x,
  y,
  rotate,
  tiltX,
  tiltY,
  scale,
  active
}: RingCardProps) {
  return (
    <div
      aria-hidden={!active}
      className="absolute left-0 top-0"
      style={{
        width: BASE_WIDTH,
        height: BASE_HEIGHT,
        transform: `translate3d(${x - BASE_WIDTH / 2}px, ${
        y - BASE_HEIGHT / 2}px, 0) rotate(${
        rotate}deg) scale(${scale})`,
        transformStyle: 'preserve-3d',
        willChange: 'transform'
      }}>
      
      <div
        className="h-full w-full overflow-hidden rounded-[14px]  shadow-[0_18px_50px_-24px_rgba(20,28,36,0.45)]"
        style={{
          transform: `perspective(900px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`
        }}>
        
        <img
          src={image}
          alt={active ? label : ''}
          loading="lazy"
          draggable={false}
          className="h-full w-full select-none object-cover" />
        
      </div>
    </div>);

}

export const RingCard = memo(RingCardBase);