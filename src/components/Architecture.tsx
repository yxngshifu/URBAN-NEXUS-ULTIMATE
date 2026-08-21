import React from 'react';
import { motion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from "react";
import { SPHERE_IMAGES } from "../data/sphereImages";
import Caption from './Caption';

const ease = [0.23, 1, 0.32, 1] as const;
const TILE = 150; // px, matches the original tile size
const DRAG_SENSITIVITY = 0.30;
const ZOOM_SENSITIVITY = 0.03;
const MIN_SCALE = 0.26;
const MAX_SCALE = 3.5;
const PITCH_LIMIT = 85; // keep the sphere from flipping over on itself

const AUTO_ROTATE_STEP = 0.05; // deg/frame idle spin, applied only at zero scroll


function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}


export default function Architecture() {
  const containerRef = useRef(null);
  const [rot, setRot] = useState({ x: 0, y: 0 });
  const [scale, setScale] = useState(1);
  const drag = useRef({ dragging: false, lastX: 0, lastY: 0, vx: 0, vy: 0 });
  const rafId = useRef(null);
  const scrollYRef = useRef(0);

  const stopGlide = () => {
    if (rafId.current) {
      cancelAnimationFrame(rafId.current);
      rafId.current = null;
    }
  };

  const onPointerDown = useCallback((e) => {
    stopGlide();
    drag.current.dragging = true;
    drag.current.lastX = e.clientX;
    drag.current.lastY = e.clientY;
    drag.current.vx = 0;
    drag.current.vy = 0;
    containerRef.current?.setPointerCapture(e.pointerId);
  }, []);

  const onPointerMove = useCallback((e) => {
    if (!drag.current.dragging) return;
    const dx = e.clientX - drag.current.lastX;
    const dy = e.clientY - drag.current.lastY;
    drag.current.lastX = e.clientX;
    drag.current.lastY = e.clientY;
    drag.current.vx = dx;
    drag.current.vy = dy;
    setRot((r) => ({
      x: clamp(r.x - dy * DRAG_SENSITIVITY, -PITCH_LIMIT, PITCH_LIMIT),
      y: r.y + dx * DRAG_SENSITIVITY,
    }));
  }, []);

  const endDrag = useCallback((e) => {
    if (!drag.current.dragging) return;
    drag.current.dragging = false;
    if (e?.pointerId != null) {
      containerRef.current?.releasePointerCapture?.(e.pointerId);
    }
    const glide = () => {
      drag.current.vx *= 0.94;
      drag.current.vy *= 0.94;
      if (Math.abs(drag.current.vx) < 0.02 && Math.abs(drag.current.vy) < 0.02) {
        rafId.current = null;
        return;
      }
      setRot((r) => ({
        x: clamp(r.x - drag.current.vy * DRAG_SENSITIVITY, -PITCH_LIMIT, PITCH_LIMIT),
        y: r.y + drag.current.vx * DRAG_SENSITIVITY,
      }));
      rafId.current = requestAnimationFrame(glide);
    };
    rafId.current = requestAnimationFrame(glide);
  }, []);

  const onWheel = useCallback((e) => {
    e.preventDefault();
    setScale((s) => clamp(s - e.deltaY * ZOOM_SENSITIVITY, MIN_SCALE, MAX_SCALE));
  }, []);
  // Tracks page scroll position so the idle spin below knows when we're
  // sitting at the very top of the page ("zero scroll").
  useEffect(() => {
    const handleScroll = () => {
      scrollYRef.current = window.scrollY;
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Idle auto-rotate, left to right, only while sitting at zero scroll and
  // not being dragged. Runs continuously; it simply no-ops otherwise, so it
  // hands off cleanly to/from manual dragging and its momentum glide.
  useEffect(() => {
    let frameId;
    const tick = () => {
      if (!drag.current.dragging && scrollYRef.current <= 0) {
        setRot((r) => ({ ...r, y: r.y + AUTO_ROTATE_STEP }));
      }
      frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, []);


  useEffect(() => stopGlide, []);
  return (
    <section
      id="intro"
      className="relative flex  min-h-screen w-full items-center justify-center px-6">
      <div
      ref={containerRef}
      data-framer-name="Grid/world wrap"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onWheel={onWheel}
      className="relative h-screen w-full touch-none select-none overflow-hidden bg-page [perspective:1000px] cursor-grab active:cursor-grabbing"
    >
      <Caption />
      <div
        className="absolute inset-0 [transform-style:preserve-3d] will-change-transform"
        style={{
          transform: `scale3d(${scale}, ${scale}, ${scale}) rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
        }}
      >
        {SPHERE_IMAGES.map((tile) => (
          <div
            key={tile.id}
            className="absolute left-1/2 top-1/2 cursor-pointer [transform-style:preserve-3d] transition-opacity duration-300 will-change-transform"
            style={{
              width: TILE,
              height: TILE,
              transform: `translate(-50%, -50%) translate3d(${tile.x}px, ${tile.y}px, ${tile.z}px) rotateY(${-rot.y}deg) rotateX(${-rot.x}deg)`,
            }}
          >
            <img
              src={tile.src}
              alt=""
              draggable={false}
              className="pointer-events-none h-full w-full select-none object-contain"
            />
          </div>
        ))}
      </div>
    </div>
    </section>);

}