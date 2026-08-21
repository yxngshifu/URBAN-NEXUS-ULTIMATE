/* ------------------------------------------------------------------ */
/*  ThemeToggle — light/dark switch, matching the site's existing       */
/*  pill-toggle language (translucent black track, cream thumb).        */
/*                                                                       */
/*  Controlled: it only touches the isDark/onToggle state you pass in,  */
/*  so it's fully decoupled from the Preloader — the Preloader keeps    */
/*  its own fixed void/ink palette and never reads theme state, so this */
/*  switch has no way to affect it.                                     */
/*                                                                       */
/*  Props:                                                               */
/*    isDark    — current theme state                                   */
/*    onToggle  — call to flip it                                       */
/*    className — optional, for tweaking placement/size per instance    */
/* ------------------------------------------------------------------ */
function ThemeToggle({ isDark, onToggle, className = "" }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={onToggle}
      className={`relative h-[24px] w-[46px] rounded-full bg-[#191f22]/100 backdrop-blur transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${className}`}
    >
      <span
        className={`absolute top-[2px] h-[20px] w-[20px] rounded-full bg-[#f2f2f2] transition-transform ${
          isDark ? "translate-x-[2px]" : "translate-x-[24px]"
        }`}
      />
    </button>
  );
}

export default ThemeToggle;
