'use client';

import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

import { SESSIONS } from '@/lib/data';
import { mergeClasses } from '@/lib/utils';
import Container from '@/components/layout/container';
import SectionHeading from '@/components/layout/section-heading';

const SessionsSection = () => {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const current = SESSIONS[index];

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const step = (by: number) =>
    setIndex((i) => (i + by + SESSIONS.length) % SESSIONS.length);

  return (
    <Container id="sessions">
      <SectionHeading
        label="Speaking"
        title="Cloud and AI sessions"
        description="Talks and workshops at engineering colleges in Pune and Nashik."
      />

      <ul className="mx-auto grid w-full max-w-6xl list-none grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {SESSIONS.map((session, i) => (
          <li
            key={session.image}
            className={
              i === 0
                ? 'sm:col-span-2 lg:col-span-4 lg:row-span-2'
                : 'lg:col-span-2'
            }
          >
            <button
              type="button"
              onClick={() => open(i)}
              className="group relative block aspect-[4/3] h-full w-full overflow-hidden rounded-2xl border border-gray-100 text-left"
              aria-label={`View photo: ${session.title}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={session.image}
                alt={session.caption}
                loading="lazy"
                className={mergeClasses(
                  'absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105',
                  session.focus
                )}
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent p-4 pt-12 text-white">
                <span className="block text-sm font-semibold md:text-base">
                  {session.title}
                </span>
                <span className="block text-xs text-white/80">
                  {session.caption}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') step(-1);
          if (e.key === 'ArrowRight') step(1);
        }}
        className="max-w-[94vw] overflow-hidden rounded-2xl bg-black p-0 text-white backdrop:bg-black/80"
      >
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={current.image}
            alt={current.caption}
            className="mx-auto max-h-[75vh] w-auto max-w-full"
          />
          <figcaption className="flex items-center justify-between gap-4 p-4">
            <button type="button" onClick={() => step(-1)} aria-label="Previous photo">
              <ChevronLeft />
            </button>
            <span className="text-center text-sm">
              <strong>{current.title}</strong> · {current.caption}
            </span>
            <button type="button" onClick={() => step(1)} aria-label="Next photo">
              <ChevronRight />
            </button>
          </figcaption>
        </figure>
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          aria-label="Close"
          className="absolute right-3 top-3 rounded-full bg-black/60 p-2"
        >
          <X className="h-5 w-5" />
        </button>
      </dialog>
    </Container>
  );
};

export default SessionsSection;
