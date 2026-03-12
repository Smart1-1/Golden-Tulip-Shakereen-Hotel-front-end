import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const useGsapPageEffects = ({ scopeRef, enabled = true, intensity = 0.8 } = {}) => {
  useEffect(() => {
    if (!enabled) return undefined;

    const scope = scopeRef?.current ?? document.body;
    const revealDistance = 60 * Math.max(intensity, 0.2);
    const parallaxDistance = 140 * Math.max(intensity, 0.2);
    const duration = 0.8 + intensity * 0.55;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-hero-mask]',
        { yPercent: 105, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1.2, ease: 'power4.out', stagger: 0.08 }
      );

      gsap.utils.toArray('[data-reveal]').forEach((item, index) => {
        gsap.fromTo(
          item,
          {
            y: revealDistance,
            opacity: 0
          },
          {
            y: 0,
            opacity: 1,
            duration,
            delay: Math.min(index * 0.03, 0.3),
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 86%',
              end: 'top 45%',
              scrub: false
            }
          }
        );
      });

      gsap.utils.toArray('[data-stagger]').forEach((container) => {
        const children = Array.from(container.children);
        gsap.fromTo(
          children,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6 + intensity * 0.4,
            ease: 'power2.out',
            stagger: 0.08,
            scrollTrigger: {
              trigger: container,
              start: 'top 84%'
            }
          }
        );
      });

      gsap.utils.toArray('[data-parallax]').forEach((item) => {
        gsap.fromTo(
          item,
          { y: -parallaxDistance * 0.33 },
          {
            y: parallaxDistance * 0.33,
            ease: 'none',
            scrollTrigger: {
              trigger: item,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true
            }
          }
        );
      });
    }, scope);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [enabled, intensity, scopeRef]);
};
