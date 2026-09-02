import React from 'react';
import { motion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from "react";
import { SPHERE_IMAGES } from "../data/sphereImages";
import Caption from './Caption';

const ease = [0.23, 1, 0.32, 1] as const;
const TILE = 150; // px, matches the original tile size
const DRAG_SENSITIVITY = 0.20;
const ZOOM_SENSITIVITY = 0.03;
const MIN_SCALE = 0.26;
const MAX_SCALE = 3.0;
const PITCH_LIMIT = 85; // keep the sphere from flipping over on itself

const AUTO_ROTATE_STEP = 0.05; // deg/frame idle spin, applied only at zero scroll


function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

// Distance between two { x, y } points — used to turn a two-finger pinch
// into a zoom ratio, the touch equivalent of wheel deltaY.
function pointerDistance(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.hypot(dx, dy);
}


export default function Architecture() {
  const containerRef = useRef(null);
  const [rot, setRot] = useState({ x: 0, y: 0 });
  const [scale, setScale] = useState(1);
  const drag = useRef({ dragging: false, lastX: 0, lastY: 0, vx: 0, vy: 0 });
  const rafId = useRef(null);
  const scrollYRef = useRef(0);

  // Keeps a live, non-stale readout of `scale` for use inside pointer
  // callbacks (which are only created once) without adding `scale` as a
  // dependency and re-binding the handlers on every frame of a pinch.
  const scaleRef = useRef(1);
  useEffect(() => {
    scaleRef.current = scale;
  }, [scale]);

  // Every currently-active pointer (mouse, pen, or finger), keyed by
  // pointerId. Its size is what tells us whether we're in single-pointer
  // "drag to rotate" mode or two-pointer "pinch to zoom" mode.
  const pointers = useRef(new Map());
  // Pinch-in-progress bookkeeping: the finger distance and sphere scale at
  // the moment the second finger touched down, so we can scale relative to
  // that instead of accumulating per-frame deltas (which drifts/jitters).
  const pinch = useRef({ active: false, startDist: 0, startScale: 1 });

  const stopGlide = () => {
    if (rafId.current) {
      cancelAnimationFrame(rafId.current);
      rafId.current = null;
    }
  };

  const onPointerDown = useCallback((e) => {
    stopGlide();
    containerRef.current?.setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointers.current.size === 1) {
      // First finger (or mouse/pen) down — behaves exactly like the
      // original single-pointer rotate drag.
      drag.current.dragging = true;
      drag.current.lastX = e.clientX;
      drag.current.lastY = e.clientY;
      drag.current.vx = 0;
      drag.current.vy = 0;
    } else if (pointers.current.size === 2) {
      // Second finger down — hand off from rotating to pinch-zooming,
      // mirroring how a wheel/trackpad scroll zooms instead of rotating.
      drag.current.dragging = false;
      const pts = Array.from(pointers.current.values());
      pinch.current = {
        active: true,
        startDist: Math.max(1, pointerDistance(pts[0], pts[1])),
        startScale: scaleRef.current
      };
    }
  }, []);

  const onPointerMove = useCallback((e) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pinch.current.active && pointers.current.size === 2) {
      const pts = Array.from(pointers.current.values());
      const dist = pointerDistance(pts[0], pts[1]);
      const ratio = dist / pinch.current.startDist;
      setScale(clamp(pinch.current.startScale * ratio, MIN_SCALE, MAX_SCALE));
      return;
    }

    if (!drag.current.dragging || pointers.current.size !== 1) return;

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
    const pointerId = e?.pointerId;
    if (pointerId != null) {
      pointers.current.delete(pointerId);
      containerRef.current?.releasePointerCapture?.(pointerId);
    }

    if (pinch.current.active) {
      if (pointers.current.size >= 2) {
        // A third finger was down too — keep pinching with whichever two
        // pointers remain, rebasing so the zoom doesn't jump.
        const pts = Array.from(pointers.current.values()).slice(0, 2);
        pinch.current = {
          active: true,
          startDist: Math.max(1, pointerDistance(pts[0], pts[1])),
          startScale: scaleRef.current
        };
        return;
      }

      pinch.current.active = false;

      if (pointers.current.size === 1) {
        // Lifted one finger out of a pinch — resume rotate drag from the
        // remaining finger's current position so there's no jump.
        const [remaining] = Array.from(pointers.current.values());
        drag.current.dragging = true;
        drag.current.lastX = remaining.x;
        drag.current.lastY = remaining.y;
        drag.current.vx = 0;
        drag.current.vy = 0;
      }
      return;
    }

    if (!drag.current.dragging) return;
    if (pointers.current.size > 0) return;

    drag.current.dragging = false;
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

  // Belt-and-braces for touch devices: stops Android's long-press context
  // menu / iOS's callout from interrupting an in-progress drag or pinch.
  const onContextMenu = useCallback((e) => {
    e.preventDefault();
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
      if (!drag.current.dragging && !pinch.current.active && scrollYRef.current <= 0) {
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
      onContextMenu={onContextMenu}
      className="relative h-screen w-full touch-none select-none overflow-hidden bg-page [perspective:1000px] cursor-grab active:cursor-grabbing"
      style={{ WebkitTouchCallout: 'none' }}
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
