import { useEffect, useState } from "react";
import { SiteNav } from './components/SiteNav';
import Architecture from './components/Architecture';
import { VisionSection } from './components/vision/VisionSection';
import { ConstructionSection } from './components/ConstructionSection';
import { ApplicationsSection } from './components/ApplicationsSection';
import { useActiveSection } from './hooks/useActiveSection';
import TopBar from './components/TopBar';
import Preloader from './components/Preloader';


// Apply dark class before React renders to prevent a flash of light mode
if (typeof document !== "undefined") {
  document.documentElement.classList.add("dark");
}

export function App() {

  const [isDark, setIsDark] = useState(true); // dark by default
  const [appRevealed, setAppRevealed] = useState(false); // navbar + page stay hidden until the preloader starts its exit

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  const active = useActiveSection();

  return (
    <div>
      <Preloader onExiting={() => setAppRevealed(true)} />

      <div
        className={`relative min-h-screen w-full bg-page transition-opacity duration-500 ease-out ${
          appRevealed ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!appRevealed}
      >
        <SiteNav active={active} />
       
        <main>
           <TopBar isDark={isDark} onToggleTheme={() => setIsDark((v) => !v)} />
          <Architecture />
          <VisionSection />
          <ConstructionSection />
          <ApplicationsSection />
        </main>
      </div>
    </div>
  );

}
