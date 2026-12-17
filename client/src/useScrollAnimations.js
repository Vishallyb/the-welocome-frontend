import { useEffect } from 'react';

// Which elements animate in as they scroll into view, and from which direction.
const TARGETS = [
  ['.section-title, .pouch-copy > *, .branding-copy > *, .contact-copy > *', 'up'],
  ['.product-card, .pouch-card, .client-card, .serve-item', 'up'],
  ['.brand-grid > *', 'zoom'],
  ['.enquiry-form', 'right'],
  ['.center.mt, .footer-grid > div, .footer-bottom-inner', 'up'],
];

export default function useScrollAnimations(dependencies) {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    TARGETS.forEach(([selector, type]) => {
      document.querySelectorAll(selector).forEach((el) => {
        if (el.dataset.anim) return;
        el.dataset.anim = type;
        // neighbours follow one another
        const position = Array.prototype.indexOf.call(el.parentElement.children, el);
        el.style.setProperty('--anim-delay', `${Math.min(position, 5) * 0.1}s`);
      });
    });

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.dataset.animIn = 'true';
        currentObserver.unobserve(entry.target);
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('[data-anim]:not([data-anim-in])').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // Re-run when content loads so new cards are picked up.
  }, dependencies);
}
