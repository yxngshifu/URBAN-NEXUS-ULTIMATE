import { useEffect, useRef, useState } from "react";
import { Hourglass } from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Design tokens                                                      */
/* ------------------------------------------------------------------ */
const COLORS = {
  void: "#0B0A08", // warm near-black backdrop
  ink: "#F4F1EA", // warm off-white type/fill
  hair: "rgba(244,241,234,0.16)", // hairline tracks
  muted: "#8C8779", // secondary label
};

const DISPLAY_FONT = "'Poppins', sans-serif";
const MONO_FONT = "'Poppins', sans-serif";
const LOAD_MS = 3000;
const EXIT_MS = 1500;
const LOGO_FADE_MS = 650;

/* ------------------------------------------------------------------ */
/*  Easing: reproduces the source site's GSAP CustomEase SVG path      */
/*  "M0,0 C0.126,0.382 0.231,0.266 0.551,0.298 0.812,0.323 0.818,1.001 1,1" */
/*  as a plain-JS piecewise cubic-bezier evaluator (no GSAP dependency) */
/* ------------------------------------------------------------------ */
const EASE_SEGMENTS = [
  { x0: 0, y0: 0, x1: 0.126, y1: 0.382, x2: 0.231, y2: 0.266, x3: 0.551, y3: 0.298 },
  { x0: 0.551, y0: 0.298, x1: 0.812, y1: 0.323, x2: 0.818, y2: 1.001, x3: 1, y3: 1 },
];

function cubicAt(t, a, b, c, d) {
  const mt = 1 - t;
  return mt * mt * mt * a + 3 * mt * mt * t * b + 3 * mt * t * t * c + t * t * t * d;
}

function customEase(x) {
  const seg = x <= EASE_SEGMENTS[0].x3 ? EASE_SEGMENTS[0] : EASE_SEGMENTS[1];
  let lo = 0,
    hi = 1,
    t = 0.5;
  for (let i = 0; i < 20; i++) {
    t = (lo + hi) / 2;
    const xt = cubicAt(t, seg.x0, seg.x1, seg.x2, seg.x3);
    if (xt < x) lo = t;
    else hi = t;
  }
  return cubicAt(t, seg.y0, seg.y1, seg.y2, seg.y3);
}

const EXIT_EASE = "cubic-bezier(0.77, 0, 0.175, 1)"; // approximates power4.inOut

/* ------------------------------------------------------------------ */
/*  Preloader — fully self-contained. Owns its own phase/progress      */
/*  state, runs the load -> exit -> logo-out sequence on mount, and    */
/*  unmounts itself (returns null) once done. There is no hero and no  */
/*  page content in here — it's just the curtain. Drop it above your   */
/*  real app; it plays once over the top and then gets out of the way. */
/*                                                                      */
/*  Props:                                                              */
/*    onExiting  — fires once, the instant the curtain starts sliding  */
/*                 away. Use this to reveal whatever sits behind it    */
/*                 (navbar, page content) so it's already in place     */
/*                 by the time the slide finishes.                     */
/*    onComplete — fires once, right as the preloader unmounts.        */
/* ------------------------------------------------------------------ */
function Preloader({ onExiting = () => {}, onComplete = () => {} }) {
  const [phase, setPhase] = useState("loading"); // loading | exiting | logoOut | done
  const [progress, setProgress] = useState(0);
  const rafRef = useRef(null);
  const reducedMotion = useRef(false);

  useEffect(() => {
    reducedMotion.current =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  }, []);

  // run the fill once on mount
  useEffect(() => {
    const duration = reducedMotion.current ? 300 : LOAD_MS;
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      const x = Math.min(1, elapsed / duration);
      const eased = customEase(x);
      setProgress(Math.min(100, Math.max(0, eased * 100)));
      if (x < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setPhase("exiting"), 150);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // advance the sequence: exiting -> logoOut -> done, firing the
  // callback for each milestone exactly once
  useEffect(() => {
    const exitMs = reducedMotion.current ? 250 : EXIT_MS;
    const logoMs = reducedMotion.current ? 150 : LOGO_FADE_MS;
    let timer;

    if (phase === "exiting") {
      onExiting();
      timer = setTimeout(() => setPhase("logoOut"), exitMs);
    } else if (phase === "logoOut") {
      timer = setTimeout(() => setPhase("done"), logoMs);
    } else if (phase === "done") {
      onComplete();
    }
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  // lock page scroll while the preloader is up
  useEffect(() => {
    if (typeof document === "undefined") return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = phase === "done" ? prev || "" : "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [phase]);

  if (phase === "done") return null;

  const containerY = phase === "loading" ? "0vh" : "-100vh";
  const logoPinned = phase === "exiting";
  const logoHidden = phase === "logoOut";

  const logoStyle = {
    fontFamily: DISPLAY_FONT,
    transform: logoPinned || logoHidden ? "translateY(100vh)" : "translateY(0vh)",
    opacity: logoHidden ? 0 : 1,
    transition: "transform 1500ms " + EXIT_EASE + ", opacity 550ms ease",
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col justify-between overflow-hidden"
      style={{
        backgroundColor: COLORS.void,
        transform: `translateY(${containerY})`,
        transition: `transform 1500ms ${EXIT_EASE}`,
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&display=swap');
        @keyframes preloader-flip { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(180deg); } }
      `}</style>

      {/* corner registration marks — quiet nod to technical drawings */}
      <CornerMarks />

      {/* pinned wordmark + credit + loader, stacked and centered as one block */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-4 px-6">
        <span
          className="flex select-none flex-col items-center text-center font-black uppercase leading-[0.9] tracking-tight"
          style={{ ...logoStyle, color: COLORS.ink, fontSize: "min(18vw, 220px)" }}
        >
          <span>URBAN</span>
          <span>NEXUS</span>
        </span>
        <div
          className="text-xs uppercase tracking-[0.2em]"
          style={{ ...logoStyle, fontFamily: MONO_FONT, color: COLORS.muted }}
        >
          © 2026
        </div>

        {/* progress readout, directly under the URBAN NEXUS wordmark */}
        <div className="relative z-10 w-full max-w-xs sm:max-w-sm">
          <div
            role="status"
            aria-live="polite"
            className="mb-3 flex items-center justify-between text-xs uppercase tracking-[0.2em]"
            style={{ fontFamily: MONO_FONT, color: COLORS.ink }}
          >
            <span>[{Math.round(progress)}%]</span>
            <span className="flex items-center gap-2" style={{ color: COLORS.muted }}>
              Loading
              <Hourglass
                size={13}
                strokeWidth={1.75}
                style={{ animation: "preloader-flip 1.6s ease-in-out infinite" }}
              />
            </span>
          </div>
          <div className="relative h-px w-full" style={{ backgroundColor: COLORS.hair }}>
            <div
              className="absolute inset-y-0 left-0"
              style={{ width: `${progress}%`, backgroundColor: COLORS.ink }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function CornerMarks() {
  const base = { position: "absolute", width: 18, height: 18, opacity: 0.35 };
  const line = { borderColor: COLORS.ink };
  return (
    <>
      <div style={{ ...base, top: 20, left: 20, borderTop: "1px solid", borderLeft: "1px solid", ...line }} />
      <div style={{ ...base, top: 20, right: 20, borderTop: "1px solid", borderRight: "1px solid", ...line }} />
      <div style={{ ...base, bottom: 20, left: 20, borderBottom: "1px solid", borderLeft: "1px solid", ...line }} />
      <div style={{ ...base, bottom: 20, right: 20, borderBottom: "1px solid", borderRight: "1px solid", ...line }} />
    </>
  );
}

export default Preloader;
