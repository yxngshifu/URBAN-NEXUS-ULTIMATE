import { useEffect, useState } from 'react';
import type { SectionId } from '../components/SiteNav';

const ids: SectionId[] = ['Architecture', 'Construction', 'Design'];

// Each nav id maps to the actual DOM id of its section element. Vision (the
// ring flythrough that sits between "intro" and "intelligence") has no nav
// entry of its own, so it isn't listed here — while it's in view neither
// "intro" nor "intelligence" contains the activation line below, so
// `current` falls back to ids[0] ('Architecture'), which is what we want.
const targetIds: Record<SectionId, string> = {
  Architecture: 'intro',
  Construction: 'intelligence',
  Design: 'applications'
};

/** The section currently occupying the middle of the viewport. */
export function useActiveSection(): SectionId {
  const [active, setActive] = useState<SectionId>('Architecture');

  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let current: SectionId = ids[0];
      for (const id of ids) {
        const el = document.getElementById(targetIds[id]);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= line && rect.bottom > line) current = id;
      }
      setActive(current);
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return active;
}