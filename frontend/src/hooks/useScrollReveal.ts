import { useEffect } from 'react';

const SELECTOR =
  '.section-title, .section-sub, .eyebrow, .card, .feature, .trainer-card, .gallery-item';

export default function useScrollReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const elements = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR)).filter(
      (el) => !el.closest('.hero') && !el.closest('.navbar')
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          el.classList.add('in');
          observer.unobserve(el);
          setTimeout(() => {
            el.classList.remove('reveal', 'in');
            el.style.transitionDelay = '';
          }, 900);
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${(i % 4) * 80}ms`;
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);
}