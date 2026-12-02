'use client';

import { useEffect, useId, useRef, useState } from 'react';
import './mascot.css';

/**
 * Hoodie, the site's mascot: the hooded figure from the profile photo, floating in the bottom
 * right corner. Its face, ">_<", turns towards a mouse pointer. A click
 * opens a short message with the email link and a way back to the top; Escape or a click
 * elsewhere closes it.
 */
export function Mascot({ name, contactUrl }: { name: string; contactUrl?: string }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const faceRef = useRef<SVGGElement>(null);
  const bubbleId = useId();

  // The face turns towards the pointer, on devices that have one.
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let frame = 0;
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = buttonRef.current?.getBoundingClientRect();
        if (!box || !faceRef.current) return;
        const dx = event.clientX - (box.left + box.width / 2);
        const dy = event.clientY - (box.top + box.height * 0.42);
        const distance = Math.hypot(dx, dy) || 1;
        const reach = Math.min(2.6, distance / 50);
        faceRef.current.setAttribute(
          'transform',
          `translate(${((dx / distance) * reach).toFixed(2)} ${((dy / distance) * reach).toFixed(2)})`,
        );
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  const backToTop = () => {
    setOpen(false);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    // Keyboard and screen reader users continue from the page's heading.
    const heading = document.querySelector<HTMLElement>('main h1');
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  };

  return (
    <div className="mascot" ref={rootRef} data-open={open || undefined}>
      <button
        ref={buttonRef}
        type="button"
        className="mascot-button"
        aria-label="Say hi to Hoodie, the site mascot"
        aria-expanded={open}
        aria-controls={bubbleId}
        onClick={() => setOpen((value) => !value)}
      >
        <svg viewBox="0 0 72 80" aria-hidden="true" focusable="false">
          <ellipse className="mascot-shadow" cx="36" cy="76" rx="17" ry="3" />
          <g className="mascot-float">
            {/* The hoodie: body, zip and pocket. */}
            <path
              className="mascot-body"
              d="M12.5 70c0-13.8 9.8-22.5 23.5-22.5S59.5 56.2 59.5 70c0 2.2-1.6 3.6-3.8 3.6H16.3c-2.2 0-3.8-1.4-3.8-3.6Z"
            />
            <path className="mascot-line" d="M36 53v20.5M25.5 64.5h21l1.8 6.5H23.7Z" />
            {/* The hood with its pointed tip, its seam and splashes of paint, as in the photo. */}
            <path
              className="mascot-hood"
              d="M36 2.5c3.2 3 9 4.6 13.4 8C55.2 15 58.5 22.6 58.5 31.5 58.5 44 49 53.5 36 53.5S13.5 44 13.5 31.5c0-8.9 3.3-16.5 9.1-21 4.4-3.4 10.2-5 13.4-8Z"
            />
            <path className="mascot-seam" d="M36 3v12.5" />
            <circle className="mascot-splash" cx="50.5" cy="15.5" r="1.7" />
            <circle className="mascot-splash" cx="54.5" cy="22" r="1" />
            <circle className="mascot-splash" cx="19" cy="45" r="1.3" />
            <circle className="mascot-splash" cx="46" cy="58" r="1.4" />
            <circle className="mascot-splash" cx="23" cy="62" r="1" />
            {/* The shadow inside the hood. */}
            <path
              className="mascot-face"
              d="M36 16.5c9.4 0 15 7.2 15 15.6 0 9.2-6.6 14.4-15 14.4S21 41.3 21 32.1c0-8.4 5.6-15.6 15-15.6Z"
            />
            <path className="mascot-strings" d="M31 45.5v9.5M41 45.5v9.5" />
            {/*
              The face, ">_<": the "_" mouth blinks like a terminal cursor, and while the message
              is open it opens into an "o" and closes again, as if saying the message.
            */}
            <g ref={faceRef} className="mascot-prompt">
              <path d="M26 27.5l5 4-5 4M46 27.5l-5 4 5 4" />
              <path className="mascot-mouth" d="M33 38.5h6" />
              <ellipse className="mascot-mouth-open" cx="36" cy="38.5" rx="2.4" ry="2.8" />
            </g>
          </g>
        </svg>
      </button>
      <div id={bubbleId} className="mascot-bubble" hidden={!open}>
        <p>
          <strong>Hi, I’m Hoodie.</strong> Got a full-stack or back-end project? {name} would like
          to hear about it.
        </p>
        <div className="mascot-actions">
          {contactUrl && <a href={contactUrl}>Send an email</a>}
          <button type="button" onClick={backToTop}>
            Back to top
          </button>
        </div>
      </div>
    </div>
  );
}
