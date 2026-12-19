import { useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import CoffeeIntro from './components/CoffeeIntro';
import HeroSection from './sections/HeroSection';
import StorySection from './sections/StorySection';
import MenuSection from './sections/MenuSection';
import SignatureSection from './sections/SignatureSection';
import GallerySection from './sections/GallerySection';
import ReviewsSection from './sections/ReviewsSection';
import ReservationSection from './sections/ReservationSection';
import ContactSection from './sections/ContactSection';
import Footer from './sections/Footer';
import { useIntroSession } from './hooks/useIntroSession';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import { useScrollLock } from './hooks/useScrollLock';
import { useScrollAnimations } from './hooks/useScrollAnimations';

export default function App() {
  const mainWrapperRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const { shouldShowIntro, markIntroComplete } = useIntroSession();

  useEffect(() => {
    if (prefersReducedMotion && shouldShowIntro) {
      markIntroComplete();
    }
  }, [prefersReducedMotion, shouldShowIntro, markIntroComplete]);

  const showIntro = shouldShowIntro && !prefersReducedMotion;

  useScrollLock(showIntro);
  useScrollAnimations(mainWrapperRef, {
    enabled: !showIntro,
    prefersReduced: prefersReducedMotion,
  });

  return (
    <div className="min-h-screen bg-warm-cream text-espresso">
      {showIntro && <CoffeeIntro onComplete={markIntroComplete} />}

      <div ref={mainWrapperRef} aria-hidden={showIntro ? 'true' : undefined}>
        <Navbar />

        <main>
          <HeroSection />
          <StorySection />
          <MenuSection />
          <SignatureSection />
          <GallerySection />
          <ReviewsSection />
          <ReservationSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </div>
  );
}
