import { useEffect } from 'react';
import Navbar from './components/Navbar';
import CoffeeIntro from './components/CoffeeIntro';
import HeroPlaceholder from './sections/HeroPlaceholder';
import { useIntroSession } from './hooks/useIntroSession';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import { useScrollLock } from './hooks/useScrollLock';

const PLACEHOLDER_SECTIONS = [
  { id: 'story', label: 'Our Story section placeholder' },
  { id: 'menu', label: 'Menu section placeholder' },
  { id: 'gallery', label: 'Gallery section placeholder' },
  { id: 'contact', label: 'Contact section placeholder' },
];

export default function App() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { shouldShowIntro, markIntroComplete } = useIntroSession();

  useEffect(() => {
    if (prefersReducedMotion && shouldShowIntro) {
      markIntroComplete();
    }
  }, [prefersReducedMotion, shouldShowIntro, markIntroComplete]);

  const showIntro = shouldShowIntro && !prefersReducedMotion;

  useScrollLock(showIntro);

  return (
    <div className="min-h-screen bg-warm-cream text-espresso">
      {showIntro && <CoffeeIntro onComplete={markIntroComplete} />}

      <div aria-hidden={showIntro ? 'true' : undefined}>
        <Navbar />

        <main>
          <HeroPlaceholder />

          {PLACEHOLDER_SECTIONS.map((section) => (
            <section
              key={section.id}
              id={section.id}
              aria-label={section.label}
              className="scroll-mt-20 border-t border-beige/30"
            />
          ))}
        </main>
      </div>
    </div>
  );
}
