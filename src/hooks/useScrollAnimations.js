import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Registers fluid, restrained GSAP + ScrollTrigger reveals and subtle parallax
 * across the main page. Fully bypassed when prefers-reduced-motion is active.
 */
export function useScrollAnimations(containerRef, { enabled = true, prefersReduced = false } = {}) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root || !enabled || prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      // Gentle hero settle once main page becomes active (avoids flash after wavy exit)
      const heroItems = root.querySelectorAll('[data-hero="stagger"]');
      if (heroItems.length > 0) {
        gsap.fromTo(
          heroItems,
          { opacity: 0.72, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          }
        );
      }

      const heroImage = root.querySelector('[data-hero="image"]');
      if (heroImage) {
        gsap.fromTo(
          heroImage,
          { scale: 1.03 },
          {
            scale: 1,
            duration: 0.95,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      }

      // Section heading reveals
      root.querySelectorAll('[data-reveal="heading"]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      // Generic fade-up blocks
      root.querySelectorAll('[data-reveal="fade-up"]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.82,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      // Image reveal wipe/scale effects
      root.querySelectorAll('[data-reveal="image"]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 24, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.95,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });

      // Subtle scroll-linked parallax layers
      root.querySelectorAll('[data-parallax]').forEach((el) => {
        const shift = Number(el.getAttribute('data-parallax')) || 32;
        gsap.fromTo(
          el,
          { y: -shift * 0.45 },
          {
            y: shift * 0.55,
            ease: 'none',
            scrollTrigger: {
              trigger: el.closest('section') || el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        );
      });

      // Staggered card grids (e.g. story pillars, gallery tiles)
      root.querySelectorAll('[data-reveal-group]').forEach((group) => {
        const items = group.querySelectorAll('[data-reveal-item]');
        if (items.length === 0) return;

        gsap.fromTo(
          items,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: group,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });
    }, containerRef);

    // Ensure trigger positions stay accurate after fonts/layout settle
    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 120);

    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [containerRef, enabled, prefersReduced]);
}
