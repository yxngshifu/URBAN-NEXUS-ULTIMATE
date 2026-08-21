import ThemeToggle from './ThemeToggle';

export default function TopBar({ isDark, onToggleTheme }) {
  return (
    <div
      className="fixed left-0 top-0 z-[1] flex min-h-[0px] w-full items-center justify-center lg:h-[60px]"
      data-framer-name="top nav div"
    >
      <div className="grid w-full grid-cols-2 items-start gap-0 px-6 py-8 sm:px-10 lg:h-full lg:grid-cols-4 lg:py-">
        {/* Tagline */}
        

       
        {/* Grid / World toggle */}
        <div className="col-span-2 row-start-2 flex h-[60px] items-center justify-start gap-3 lg:col-span-1 lg:col-start-3 lg:row-start-1">
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
        </div>
        {/* Day / night switch */}
       
      </div>
    </div>
  );
}
