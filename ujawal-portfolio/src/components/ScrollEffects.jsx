import React, { useEffect } from 'react';
import { useLocation } from 'react-router';

export default function ScrollEffects() {
  const location = useLocation();

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('has-motion');
    let observer;
    let mutationObserver;
    let frame = 0;
    const main = document.querySelector('main') || document.body;

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -35px 0px' });

      const revealTargets = 'main .content-section, main .page-intro, main .page-section, main .contact-banner, main .skills-band, main .project-card, main .about-cta, main .project-detail-hero, main .detail-section, main .detail-sidebar, main .github-showcase-head, main .repo-card, main .spotlight-card, main .toolkit-group-card';
      const observePending = () => {
        main.querySelectorAll(revealTargets).forEach((element, index) => {
          element.classList.add('reveal');
          if (element.dataset.motionObserved) return;
          element.dataset.motionObserved = 'true';
          if (!element.style.getPropertyValue('--reveal-index')) element.style.setProperty('--reveal-index', index % 8);
          if (!element.style.getPropertyValue('--reveal-delay')) element.style.setProperty('--reveal-delay', `${(index % 8) * 55}ms`);
          observer.observe(element);
        });
      };
      observePending();
      mutationObserver = new MutationObserver(observePending);
      mutationObserver.observe(main, { childList: true, subtree: true });
    } else {
      main.querySelectorAll('.reveal, .content-section, .page-intro, .page-section, .contact-banner, .skills-band, .project-card, .spotlight-card, .repo-card').forEach((element) => element.classList.add('reveal', 'is-visible'));
    }

    const updateScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, window.scrollY / max));
        root.style.setProperty('--scroll-progress', progress.toFixed(4));
        root.style.setProperty('--scroll-y', `${window.scrollY}px`);
        root.style.setProperty('--hero-parallax', `${window.scrollY * -0.035}px`);
      });
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll);

    // Magnetic movement is deliberately subtle and only enabled for fine pointers.
    const cleanups = [];
    if (window.matchMedia?.('(pointer: fine)').matches && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      const bindMagnetic = () => {
        document.querySelectorAll('[data-magnetic]').forEach((element) => {
          if (element.dataset.magneticBound) return;
          element.dataset.magneticBound = 'true';
          const move = (event) => {
            const rect = element.getBoundingClientRect();
            const dx = (event.clientX - rect.left - rect.width / 2) * 0.12;
            const dy = (event.clientY - rect.top - rect.height / 2) * 0.12;
            element.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
          };
          const reset = () => { element.style.transform = ''; };
          element.addEventListener('pointermove', move);
          element.addEventListener('pointerleave', reset);
          cleanups.push(() => {
            element.removeEventListener('pointermove', move);
            element.removeEventListener('pointerleave', reset);
            element.style.transform = '';
            delete element.dataset.magneticBound;
          });
        });
      };
      bindMagnetic();
      const magneticObserver = new MutationObserver(bindMagnetic);
      magneticObserver.observe(document.body, { childList: true, subtree: true });
      cleanups.push(() => magneticObserver.disconnect());
    }

    return () => {
      observer?.disconnect();
      mutationObserver?.disconnect();
      cleanups.forEach((cleanup) => cleanup());
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, [location.pathname]);

  return null;
}
