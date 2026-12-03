import { MathComic } from '@/data/comics';

export function ComicStrip({ comic }: { comic: MathComic }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-700 bg-slate-900 p-5">
      <h3 className="text-lg font-semibold text-white">{comic.title}</h3>
      <p className="mt-1 text-xs italic text-slate-400">{comic.description}</p>
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {comic.panels.map((panel, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center justify-center rounded-xl border border-slate-700 bg-slate-950 p-2 text-center"
          >
            <span className="text-3xl" aria-hidden="true">
              {panel.emoji}
            </span>
            <p className="mt-1 text-[10px] leading-tight text-slate-300">
              {panel.caption}
            </p>
          </div>
        ))}
      </div>
    </article>
  );
}