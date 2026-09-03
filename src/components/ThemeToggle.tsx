import { Moon, Sun } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

/* ------------------------------------------------------------------ */
/*  ThemeToggle — light/dark switch.                                    */
/*                                                                       */
/*  Built from the site's own tokens (ink / page / hairline) rather      */
/*  than hardcoded hex, so the track and thumb actually re-theme with    */
/*  isDark instead of staying frozen to one palette. The thumb's         */
/*  sun/moon crossfade uses the same ease curve as the rest of the site  */
/*  (ConstructionSection, ApplicationsSection, IntelligenceCard) so it   */
/*  reads as the same hand rather than an imported component.            */
/*                                                                       */
/*  Controlled: it only touches the isDark/onToggle state you pass in,  */
/*  so it's fully decoupled from the Preloader — the Preloader keeps    */
/*  its own fixed void/ink palette and never reads theme state, so this */
/*  switch has no way to affect it.                                     */
/*                                                                       */
/*  Geometry: the thumb's two positions are derived from shared track/  */
/*  thumb/padding constants so they can't drift out of sync, and         */
/*  `shrink-0` stops a flex/grid parent (e.g. the nav on small screens)  */
/*  from squeezing the track narrower than the thumb's travel assumes.  */
/*                                                                       */
/*  Default (isDark = true) sits left; toggling moves it right.         */
/*                                                                       */
/*  Props:                                                               */
/*    isDark    — current theme state                                   */
/*    onToggle  — call to flip it                                       */
/*    className — optional, for tweaking placement/size per instance    */
/* ------------------------------------------------------------------ */
const ease = [0.23, 1, 0.32, 1] as const;

const TRACK_WIDTH = 46;
const TRACK_HEIGHT = 24;
const THUMB_SIZE = 20;
const PADDING = 2; // inset kept on every side, in both thumb positions
const ICON_SIZE = 11;

const THUMB_LEFT = PADDING;
const THUMB_RIGHT = TRACK_WIDTH - THUMB_SIZE - PADDING;

function ThemeToggle({ isDark, onToggle, className = "" }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={onToggle}
      className={`relative shrink-0 rounded-full border border-hairline bg-page/50 backdrop-blur-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${className}`}
      style={{ width: TRACK_WIDTH, height: TRACK_HEIGHT }}
    >
      <motion.span
        className="absolute top-[2px] flex items-center justify-center rounded-full bg-ink"
        style={{ width: THUMB_SIZE, height: THUMB_SIZE }}
        animate={{ x: isDark ? THUMB_LEFT : THUMB_RIGHT }}
        transition={{ duration: 0.32, ease }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {isDark ? (
            <motion.span
              key="moon"
              initial={{ opacity: 0, rotate: -50 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 50 }}
              transition={{ duration: 0.2, ease }}
              className="flex"
            >
              <Moon
                aria-hidden="true"
                size={ICON_SIZE}
                strokeWidth={2}
                className="text-page"
              />
            </motion.span>
          ) : (
            <motion.span
              key="sun"
              initial={{ opacity: 0, rotate: 50 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: -50 }}
              transition={{ duration: 0.2, ease }}
              className="flex"
            >
              <Sun
                aria-hidden="true"
                size={ICON_SIZE}
                strokeWidth={2}
                className="text-page"
              />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.span>
    </button>
  );
}

export default ThemeToggle;
