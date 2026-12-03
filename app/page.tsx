import Link from 'next/link';
import { MATH_EXERCISES } from '@/data/exercises';
import { FUN_FACTS } from '@/data/funFacts';
import { MATH_JOKES } from '@/data/jokes';
import { MATH_COMICS } from '@/data/comics';
import { WORKED_EXAMPLES } from '@/data/examples';
import { FunFactCard } from '@/components/FunFactCard';
import { JokeCard } from '@/components/JokeCard';
import { ComicStrip } from '@/components/ComicStrip';

export default function HomePage() {
  const stats = [
    { emoji: '🧮', label: 'Ejercicios', value: String(MATH_EXERCISES.length) },
    { emoji: '💡', label: 'Curiosidades', value: String(FUN_FACTS.length) },
    { emoji: '😂', label: 'Chistes', value: String(MATH_JOKES.length) },
  ];

  const features: {
    emoji: string;
    title: string;
    text: string;
    href: string;
    cta: string;
    isHash: boolean;
  }[] = [
    {
      emoji: '🧮',
      title: 'Ejercicios interactivos',
      text: 'Porcentajes y ecuaciones con pistas y resolución paso a paso.',
      href: '/practica',
      cta: 'Practicar ahora',
      isHash: false,
    },
    {
      emoji: '💡',
      title: 'Datos curiosos',
      text: 'Hechos asombrosos sobre números, geometría y el universo matemático.',
      href: '#curiosidades',
      cta: 'Ver curiosidades',
      isHash: true,
    },
    {
      emoji: '😂',
      title: 'Chistes y cómics',
      text: 'El humor como puerta de entrada: chistes clásicos y viñetas.',
      href: '#humor',
      cta: 'Reír un poco',
      isHash: true,
    },
  ];

  const cardClass =
    'group flex flex-col rounded-2xl border border-slate-700 bg-slate-900 p-5 transition hover:border-cyan-700 focus:outline-none focus:ring-2 focus:ring-cyan-400';

  return (
    <main id="main-content" tabIndex={-1}>
      {/* HERO */}
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
              Bienvenido a Mate Divertida
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Matemáticas <span className="text-cyan-400">sin miedo</span>, con humor y curiosidades.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Practica con ejercicios interactivos, descubre datos sorprendentes, ríete con chistes
              matemáticos y disfruta de nuestros cómics. Aprende a tu ritmo, sin presión.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/practica"
                className="rounded-xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-300"
              >
                Empezar a practicar →
              </Link>
              <a
                href="#curiosidades"
                className="rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              >
                Ver curiosidades
              </a>
            </div>
          </div>
          <div className="rounded-3xl border border-slate-700 bg-slate-900/70 p-6">
            <div className="grid grid-cols-3 gap-3 text-center">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl bg-slate-950/70 p-3">
                  <div className="text-2xl" aria-hidden="true">
                    {stat.emoji}
                  </div>
                  <div className="mt-1 text-lg font-bold text-white">
                    {stat.value}
                  </div>
                  <div className="text-[10px] uppercase tracking-wide text-slate-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-2xl border border-cyan-800/60 bg-cyan-950/40 p-3 text-center text-sm text-cyan-100">
              <span className="font-semibold">Dato del día:</span> ¿Sabías que 0.999… es
              exactamente igual a 1?
            </div>
          </div>
        </div>
      </section>

      {/* QUÉ VAS A ENCONTRAR */}
      <section
        className="mx-auto max-w-5xl px-4 py-12 sm:px-6"
        aria-labelledby="features-title"
      >
        <h2 id="features-title" className="text-2xl font-bold text-white">
          ¿Qué vas a encontrar?
        </h2>
        <p className="mt-2 text-sm text-slate-300">
          Tres formas de acercarte a las matemáticas.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const content = (
              <>
                <div className="text-3xl" aria-hidden="true">
                  {feature.emoji}
                </div>
                <h3 className="mt-3 text-lg font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-300">
                  {feature.text}
                </p>
                <span className="mt-4 text-sm font-medium text-cyan-400 group-hover:text-cyan-300">
                  {feature.cta} →
                </span>
              </>
            );

            return feature.isHash ? (
              <a key={feature.title} href={feature.href} className={cardClass}>
                {content}
              </a>
            ) : (
              <Link key={feature.title} href={feature.href} className={cardClass}>
                {content}
              </Link>
            );
          })}
        </div>
      </section>

      {/* EJEMPLOS RESUELTOS */}
      <section
        className="mx-auto max-w-5xl px-4 py-12 sm:px-6"
        aria-labelledby="examples-title"
      >
        <h2 id="examples-title" className="text-2xl font-bold text-white">
          📝 Ejemplos resueltos
        </h2>
        <p className="mt-2 text-sm text-slate-300">
          Tres problemas explicados paso a paso. Pulsa para ver la solución.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {WORKED_EXAMPLES.map((ex) => (
            <details
              key={ex.id}
              className="group rounded-2xl border border-slate-700 bg-slate-900 p-5 open:border-cyan-700"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
                <span className="font-semibold text-white">{ex.title}</span>
                <span
                  aria-hidden="true"
                  className="text-xl font-bold text-cyan-400 transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm italic text-slate-300">{ex.problem}</p>
              <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm text-slate-200">
                {ex.solution.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </details>
          ))}
        </div>
      </section>

      {/* CURIOSIDADES */}
      <section
        id="curiosidades"
        className="mx-auto max-w-5xl scroll-mt-20 px-4 py-12 sm:px-6"
        aria-labelledby="curiosidades-title"
      >
        <h2 id="curiosidades-title" className="text-2xl font-bold text-white">
          💡 Datos curiosos
        </h2>
        <p className="mt-2 text-sm text-slate-300">
          Diez hechos matemáticos que probablemente no conocías.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FUN_FACTS.map((fact) => (
            <FunFactCard key={fact.id} fact={fact} />
          ))}
        </div>
      </section>

      {/* HUMOR: CHISTES */}
      <section
        id="humor"
        className="mx-auto max-w-5xl scroll-mt-20 px-4 py-12 sm:px-6"
        aria-labelledby="humor-title"
      >
        <h2 id="humor-title" className="text-2xl font-bold text-white">
          😂 Chistes matemáticos
        </h2>
        <p className="mt-2 text-sm text-slate-300">
          Pulsa para revelar el remate. Advertencia: pueden provocar carcajadas geométricas.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MATH_JOKES.map((joke) => (
            <JokeCard key={joke.id} joke={joke} />
          ))}
        </div>
      </section>

      {/* CÓMICS */}
      <section
        id="comics"
        className="mx-auto max-w-5xl scroll-mt-20 px-4 py-12 sm:px-6"
        aria-labelledby="comics-title"
      >
        <h2 id="comics-title" className="text-2xl font-bold text-white">
          🎨 Cómics
        </h2>
        <p className="mt-2 text-sm text-slate-300">
          Historietas cortas de cuatro viñetas. Ríe, aprende y comparte.
        </p>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {MATH_COMICS.map((comic) => (
            <ComicStrip key={comic.id} comic={comic} />
          ))}
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <div className="rounded-3xl border border-cyan-800/60 bg-gradient-to-br from-cyan-950/60 to-slate-900 p-8 text-center sm:p-12">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            ¿Listo para practicar?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300 sm:text-base">
            Los ejercicios están diseñados para que aprendas a tu ritmo, con pistas cuando las
            necesites y sin presión de tiempo.
          </p>
          <Link
            href="/practica"
            className="mt-6 inline-flex rounded-xl bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-300"
          >
            Ir a los ejercicios →
          </Link>
        </div>
      </section>
    </main>
  );
}