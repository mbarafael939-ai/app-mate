'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Enlace de navegación que se marca como activo cuando la ruta
 * coincide con el destino. Anuncia el estado con aria-current="page".
 *
 * Los enlaces con hash (/#curiosidades) NO se marcan como activos
 * porque apuntan a secciones dentro de una página, no a una ruta.
 */
export function NavLink({ href, children, className = '' }: NavLinkProps) {
  const pathname = usePathname();
  const [path, hash] = href.split('#');
  const targetPath = path || '/';

  const isActive = hash
    ? false
    : targetPath === '/'
      ? pathname === '/'
      : pathname.startsWith(targetPath);

  const baseClass = 'rounded-lg px-3 py-1.5 text-sm transition';
  const stateClass = isActive
    ? 'bg-cyan-950 text-cyan-200 font-semibold'
    : 'text-slate-300 hover:bg-slate-800 hover:text-white';

  return (
    <Link
      href={href}
      aria-current={isActive ? 'page' : undefined}
      className={`${baseClass} ${stateClass} ${className}`.trim()}
    >
      {children}
    </Link>
  );
}