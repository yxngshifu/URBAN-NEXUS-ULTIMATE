import { useEffect, useState } from "react";

// Coarse pointer (finger) devices don't have a scroll wheel — the sphere
// exposes zoom there via a two-finger pinch instead, so the hint text
// should say so rather than describing a gesture the device doesn't have.
function useIsTouchDevice() {
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mql = window.matchMedia("(pointer: coarse)");
    const update = () => setIsTouch(mql.matches);
    update();
    mql.addEventListener?.("change", update);
    return () => mql.removeEventListener?.("change", update);
  }, []);

  return isTouch;
}

export default function Caption() {
  const isTouch = useIsTouchDevice();

  return (
    <div
      className="pointer-events-none absolute right-10 top-1/2 z-[1] -translate-y-1/2 text-right"
      data-framer-name="Caption"
    >
      <p className="font-['Poppins'] text-[0.83em] font-bold uppercase leading-[1.2em] text-[##606c38] tracking-wide2 text-caption">
        {isTouch ? (
          <>
            Drag to rotate.
            <br />
            Pinch to zoom.
          </>
        ) : (
          <>
            Drag to rotate.
            <br />
            Scroll to zoom.
          </>
        )}
      </p>
    </div>
  );
}
