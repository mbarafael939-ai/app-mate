'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Garantiza que al navegar a /#seccion o estando ya en la página
 * con hash, el scroll se ejecute DESPUÉS del montaje del contenido.
 *
 * Resuelve el bug de redirección donde el navegador llega a la
 * página destino pero no se desplaza a la sección solicitada.
 */
export function HashScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const scrollToHash = () => {
      const hash = window.location.hash.slice(1);
      if (!hash) return;

      // Reintenta hasta 10 veces con 50ms de separación (500ms total)
      // para dar tiempo a que el contenido de la nueva ruta se monte.
      const tryScroll = (attemptsLeft: number) => {
        const el = document.getElementById(hash);
        if (el) {
          const reduceMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
          ).matches;
          el.scrollIntoView({
            behavior: reduceMotion ? 'auto' : 'smooth',
            block: 'start',
          });
          return;
        }
        if (attemptsLeft > 0) {
          setTimeout(() => tryScroll(attemptsLeft - 1), 50);
        }
      };

      tryScroll(10);
    };

    scrollToHash();
    window.addEventListener('hashchange', scrollToHash);
    return () => window.removeEventListener('hashchange', scrollToHash);
  }, [pathname]);

  return null;
}