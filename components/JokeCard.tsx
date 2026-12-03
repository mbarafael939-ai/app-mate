'use client';

import { useState } from 'react';
import { MathJoke } from '@/data/jokes';

export function JokeCard({ joke }: { joke: MathJoke }) {
  const [revealed, setRevealed] = useState(false);

  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-700 bg-slate-900 p-5">
      <span className="mb-3 inline-block self-start rounded-full border border-fuchsia-800 bg-fuchsia-950 px-2.5 py-0.5 text-xs font-medium text-fuchsia-200">
        {joke.category}
      </span>
      <p className="text-base font-medium text-slate-100">{joke.setup}</p>
      <div className="mt-3 flex-1">
        {revealed ? (
          <p
            className="rounded-xl border border-emerald-800/60 bg-emerald-950/40 p-3 text-sm leading-relaxed text-emerald-100"
            aria-live="polite"
          >
            {joke.punchline}
          </p>
        ) : (
          <button
            type="button"
            onClick={() => setRevealed(true)}
            className="rounded-xl border border-amber-700/70 bg-amber-950/40 px-3 py-2 text-sm font-medium text-amber-200 transition hover:bg-amber-900/40 focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            👀 Revelar remate
          </button>
        )}
      </div>
    </article>
  );
}