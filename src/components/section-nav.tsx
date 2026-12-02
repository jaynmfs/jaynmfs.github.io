'use client';

import { useEffect, useId, useState } from 'react';

export type NavSection = { id: string; title: string };

/**
 * "On this page": links to the profile's sections, shown in the right-hand column on wide pages.
 * The section being read is marked: the last one whose heading has passed the top third of the
 * window, or the last section once the page reaches its end.
 */
export function SectionNav({
  sections,
  timelineHref,
}: {
  sections: NavSection[];
  timelineHref?: string;
}) {
  const [current, setCurrent] = useState<string>();
  const titleId = useId();
  const ids = sections.map(({ id }) => id).join(' ');

  useEffect(() => {
    const targets = ids.split(' ').flatMap((id) => document.getElementById(id) ?? []);
    if (targets.length === 0) return;
    const update = () => {
      const line = window.innerHeight / 3;
      const atEnd =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const passed = targets.filter((target) => target.getBoundingClientRect().top <= line);
      setCurrent((atEnd ? targets.at(-1) : passed.at(-1))?.id);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [ids]);

  return (
    <nav className="toc" aria-labelledby={titleId}>
      <p id={titleId} className="toc-title">
        On this page
      </p>
      <ul>
        {sections.map(({ id, title }) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={id === current ? 'true' : undefined}>
              {title}
            </a>
          </li>
        ))}
      </ul>
      {timelineHref && (
        <a className="section-link toc-more" href={timelineHref}>
          Work timeline
          <span aria-hidden="true">→</span>
        </a>
      )}
    </nav>
  );
}
