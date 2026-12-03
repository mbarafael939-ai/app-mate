import type { Metadata } from 'next';
import Link from 'next/link';
import { Calculator } from '@/components/Calculator';

export const metadata: Metadata = {
  title: 'Calculadora · Mate Divertida',
  description:
    'Calculadora aritmética con historial y explicación del botón %. Una herramienta para aprender, no solo para resolver.',
};

export default function CalculadoraPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="bg-slate-950 px-4 py-8 text-slate-100 sm:px-6"
    >
      <div className="mx-auto max-w-2xl space-y-6">
        <nav aria-label="Ruta de navegación" className="text-sm text-slate-400">
          <Link
            href="/"
            className="inline-flex items-center gap-1 rounded hover:text-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          >
            ← Volver al inicio
          </Link>
        </nav>

        <header className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
            Herramienta · Aritmética
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Calculadora con historial
          </h1>
          <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
            Suma, resta, multiplica, divide, usa paréntesis y porcentajes. Funciona con teclado
            (números, operadores, Enter para calcular, Backspace para borrar, Escape para limpiar).
            Cada resultado queda en el historial para que puedas reutilizarlo.
          </p>
        </header>

        <Calculator />

        <aside
          aria-labelledby="calc-tips-title"
          className="rounded-xl border border-slate-700 bg-slate-900 p-4 text-sm text-slate-300"
        >
          <h2
            id="calc-tips-title"
            className="mb-2 font-semibold text-white"
          >
            Trucos para aprovecharla
          </h2>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>
              Usa <code className="rounded bg-slate-950 px-1">Enter</code> para
              calcular y <code className="rounded bg-slate-950 px-1">Escape</code>{' '}
              para limpiar.
            </li>
            <li>
              Los resultados se copian al portapapeles con el botón{' '}
              <strong>Copiar resultado</strong>.
            </li>
            <li>
              Pulsa cualquier fila del historial para volver a usar esa expresión.
            </li>
            <li>
              Practica con los ejercicios de{' '}
              <Link
                href="/practica"
                className="text-cyan-400 hover:text-cyan-300 underline-offset-2 hover:underline"
              >
                /practica
              </Link>{' '}
              y comprueba tus cálculos aquí.
            </li>
          </ul>
        </aside>
      </div>
    </main>
  );
}