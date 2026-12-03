import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import './globals.css';
import { HashScroll } from '@/components/HashScroll';
import { NavLink } from '@/components/NavLink';

export const metadata: Metadata = {
  title: 'Mate Divertida · Práctica y curiosidades',
  description:
    'Aprende matemáticas con ejercicios interactivos, datos curiosos, chistes y cómics. Sin presión, a tu ritmo.',
};

export const viewport: Viewport = {
  themeColor: '#020617',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="flex min-h-screen flex-col bg-slate-950 text-slate-100 antialiased">
        {/* Skip-link para usuarios de teclado/lectores */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-cyan-500 focus:px-4 focus:py-2 focus:font-semibold focus:text-slate-950"
        >
          Saltar al contenido
        </a>

        {/* Gestiona el scroll a #secciones tras navegación */}
        <HashScroll />

        <header className="sticky top-0 z-10 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
          <nav
            className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6"
            aria-label="Navegación principal"
          >
            <Link
              href="/"
              className="flex items-center gap-2 font-bold text-white"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500 text-lg text-slate-950"
              >
                π
              </span>
              <span>Mate Divertida</span>
            </Link>
           <ul className="flex flex-wrap items-center gap-1">
  <li>
    <NavLink href="/">Inicio</NavLink>
  </li>
  <li>
    <NavLink href="/practica">Practicar</NavLink>
  </li>
  <li>
    <NavLink href="/calculadora">Calculadora</NavLink>
  </li>
  <li>
    <NavLink href="/#curiosidades">Curiosidades</NavLink>
  </li>
  <li>
    <NavLink href="/#humor">Humor</NavLink>
  </li>
</ul>
          </nav>
        </header>

        <div className="flex-1">{children}</div>

        <footer className="border-t border-slate-800 bg-slate-950 py-6 text-center text-sm text-slate-400">
          <p>© 2026 Mate Divertida · Hecho con Next.js, React y Tailwind</p>
        </footer>
      </body>
    </html>
  );
}