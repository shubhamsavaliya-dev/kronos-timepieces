import { useEffect, useState } from 'react';

export interface SectionAnchor {
  id: string;
  index: string;
  label: string;
}

export const HOME_SECTIONS: readonly SectionAnchor[] = [
  { id: 'section-01', index: '01', label: 'HERO' },
  { id: 'section-02', index: '02', label: 'COLLECTION' },
  { id: 'section-03', index: '03', label: 'CALIBERS' },
  { id: 'section-04', index: '04', label: 'ATELIER' },
  { id: 'section-05', index: '05', label: 'CONCIERGE' },
];

export function SectionIndicator() {
  const [activeId, setActiveId] = useState<string>('section-01');

  useEffect(() => {
    const elements = HOME_SECTIONS.map((s) =>
      document.getElementById(s.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-32% 0px -32% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <aside
      aria-label="Section navigation"
      className="fixed top-1/2 right-5 z-40 hidden -translate-y-1/2 flex-col items-end gap-3.5 xl:flex"
    >
      {HOME_SECTIONS.map((section) => {
        const isActive = activeId === section.id;
        return (
          <button
            key={section.id}
            type="button"
            onClick={() => scrollToSection(section.id)}
            aria-label={`Scroll to ${section.label}`}
            className="group flex cursor-pointer items-center gap-2.5 focus:outline-none"
          >
            <span
              className={`font-mono text-[9px] tracking-[0.22em] transition-all duration-300 ${
                isActive
                  ? 'translate-x-0 text-[#E2C48E] opacity-100'
                  : 'translate-x-1 text-slate-500 opacity-0 group-hover:translate-x-0 group-hover:text-slate-300 group-hover:opacity-100'
              }`}
            >
              {section.index}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                isActive
                  ? 'h-2.5 w-2.5 bg-[#C9A96E] shadow-[0_0_10px_rgba(201,169,110,0.95)]'
                  : 'h-1.5 w-1.5 bg-white/25 group-hover:bg-white/65'
              }`}
            />
          </button>
        );
      })}
    </aside>
  );
}
