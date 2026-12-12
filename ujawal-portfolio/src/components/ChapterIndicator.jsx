import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router';

const chapters = [
  { id: 'chapter-midnight', label: 'Midnight Quantum', short: '01' },
  { id: 'chapter-aurora', label: 'Titanium Aurora', short: '02' },
  { id: 'chapter-solar', label: 'Solar Amber & Carbon', short: '03' },
  { id: 'chapter-stealth', label: 'Stealth Titanium', short: '04' },
];

export default function ChapterIndicator() {
  const location = useLocation();
  const [active, setActive] = useState('chapter-midnight');

  useEffect(() => {
    if (location.pathname !== '/') return undefined;
    const targets = chapters.map((chapter) => document.getElementById(chapter.id)).filter(Boolean);
    if (!targets.length || !('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: '-28% 0px -48% 0px', threshold: [0, .15, .35, .6] });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [location.pathname]);

  if (location.pathname !== '/') return null;
  return (
    <nav className="chapter-indicator" aria-label="Portfolio chapters">
      {chapters.map((chapter) => (
        <button type="button" key={chapter.id} className={active === chapter.id ? 'chapter-dot is-active' : 'chapter-dot'} onClick={() => document.getElementById(chapter.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })} aria-label={`Go to ${chapter.label}`} aria-current={active === chapter.id ? 'step' : undefined}>
          <span>{chapter.short}</span>
        </button>
      ))}
      <div className="chapter-indicator-label">{chapters.find((chapter) => chapter.id === active)?.label}</div>
    </nav>
  );
}
