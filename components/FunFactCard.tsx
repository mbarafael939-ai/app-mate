import { FunFact } from '@/data/funFacts';

export function FunFactCard({ fact }: { fact: FunFact }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-700 bg-slate-900 p-5 transition hover:border-slate-600">
      <div className="text-3xl" aria-hidden="true">
        {fact.emoji}
      </div>
      <h3 className="mt-3 text-lg font-semibold text-white">{fact.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-300">
        {fact.content}
      </p>
    </article>
  );
}