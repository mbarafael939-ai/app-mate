import Link from 'next/link';

export default function NotFound() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center"
    >
      <p
        className="text-6xl font-bold text-cyan-400 sm:text-8xl"
        aria-hidden="true"
      >
        404
      </p>
      <h1 className="mt-6 text-2xl font-bold text-white sm:text-3xl">
        Página no encontrada
      </h1>
      <p className="mt-3 text-sm text-slate-300 sm:text-base">
        La URL que buscas no existe o cambió de sitio. Puedes volver al inicio
        o ir directo a practicar.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-300"
        >
          ← Volver al inicio
        </Link>
        <Link
          href="/practica"
          className="rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-400"
        >
          Ir a practicar
        </Link>
      </div>
    </main>
  );
}