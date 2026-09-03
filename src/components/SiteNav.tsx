import React from 'react';
import ThemeToggle from './ThemeToggle';

export type SectionId = 'Architecture' | 'Construction' | 'Design';

const items: { id: SectionId; label: string; targetId: string }[] = [
{ id: 'Architecture', label: 'Architecture', targetId: 'intro' },
{ id: 'Construction', label: 'Construction', targetId: 'intelligence' },
{ id: 'Design', label: 'Nexus', targetId: 'applications' }];


type SiteNavProps = {
  active: SectionId;
  isDark: boolean;
  onToggleTheme: () => void;
};

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

}

// Three-column grid (side / center / side) rather than a plain flex row —
// this is what keeps the section links mathematically centered on the
// viewport regardless of what sits in the side columns, while the toggle
// stays pinned to the right-hand column at every breakpoint instead of
// reflowing underneath on mobile the way the old TopBar grid did.
export function SiteNav({ active, isDark, onToggleTheme }: SiteNavProps) {
  const handleClick = (
  e: React.MouseEvent<HTMLAnchorElement>,
  targetId: string) =>
  {
    const el = document.getElementById(targetId);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start'
    });
  };

  return (
    <nav
      aria-label="Sections"
      className="fixed inset-x-0 top-0 z-50 grid grid-cols-[1fr_auto_1fr] items-center gap-4 px-6 py-8 sm:px-10">
      
      {/* Empty left column — balances the toggle's column so the center
          column (the links) stays truly centered on the viewport. */}
      <div aria-hidden="true" />

      <ul className="flex items-center justify-center gap-8 sm:gap-12">
        {items.map((item) => {
          const isActive = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.targetId}`}
                onClick={(e) => handleClick(e, item.targetId)}
                aria-current={isActive ? 'true' : undefined}
                className={`font-['Poppins'] text-[11px] uppercase tracking-nav transition-colors duration-200 ease-out ${
                isActive ?
                'text-ink' :
                'text-muted/60 hover:text-muted focus-visible:text-ink'}`
                }>
                
                {item.label}
              </a>
            </li>);

        })}
      </ul>

      <div className="flex justify-end">
        <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
      </div>
    </nav>);

}
