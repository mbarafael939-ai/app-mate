'use client';

import { useEffect, useRef, useState } from 'react';

interface CalcEntry {
  expression: string;
  result: string;
  ts: number;
}

const BUTTONS: { label: string; value: string; kind: 'num' | 'op' | 'fn' | 'eq' }[] = [
  { label: 'C', value: 'C', kind: 'fn' },
  { label: '⌫', value: 'BACK', kind: 'fn' },
  { label: '(', value: '(', kind: 'fn' },
  { label: ')', value: ')', kind: 'fn' },
  { label: '%', value: '%', kind: 'fn' },

  { label: '7', value: '7', kind: 'num' },
  { label: '8', value: '8', kind: 'num' },
  { label: '9', value: '9', kind: 'num' },
  { label: '÷', value: '/', kind: 'op' },

  { label: '4', value: '4', kind: 'num' },
  { label: '5', value: '5', kind: 'num' },
  { label: '6', value: '6', kind: 'num' },
  { label: '×', value: '*', kind: 'op' },

  { label: '1', value: '1', kind: 'num' },
  { label: '2', value: '2', kind: 'num' },
  { label: '3', value: '3', kind: 'num' },
  { label: '−', value: '-', kind: 'op' },

  { label: '0', value: '0', kind: 'num' },
  { label: '.', value: '.', kind: 'num' },
  { label: '+', value: '+', kind: 'op' },
  { label: '=', value: 'EQ', kind: 'eq' },
];

/**
 * Evalúa una expresión aritmética de forma segura.
 * Solo permite dígitos, punto, espacios y operadores + - * / ( ) y %.
 * Devuelve null si la expresión no es válida o el resultado no es finito.
 */
function safeEval(expression: string): number | null {
  if (!expression || expression.length > 200) return null;
  if (!/^[\d\s.+\-*/()%]+$/.test(expression)) return null;

  // Convertir % a /100
  const prepared = expression.replace(/%/g, '/100');

  // Verificar paréntesis balanceados
  let depth = 0;
  for (const ch of prepared) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (depth < 0) return null;
  }
  if (depth !== 0) return null;

  try {
    // eslint-disable-next-line no-new-func
    const result = Function(`"use strict"; return (${prepared});`)();
    if (typeof result !== 'number' || !Number.isFinite(result)) return null;
    return result;
  } catch {
    return null;
  }
}

function formatNumber(n: number): string {
  if (Number.isInteger(n)) return n.toString();
  // Hasta 10 decimales, sin ceros a la derecha
  return parseFloat(n.toFixed(10)).toString();
}

export function Calculator() {
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState('');
  const [error, setError] = useState('');
  const [history, setHistory] = useState<CalcEntry[]>([]);
  const [copied, setCopied] = useState(false);
  const displayRef = useRef<HTMLDivElement>(null);

  const append = (token: string) => {
    setError('');
    setExpression((prev) => {
      if (prev.length >= 200) return prev;
      return prev + token;
    });
  };

  const backspace = () => {
    setError('');
    setExpression((prev) => prev.slice(0, -1));
  };

  const clear = () => {
    setExpression('');
    setResult('');
    setError('');
  };

  const evaluate = () => {
    if (!expression.trim()) return;
    const value = safeEval(expression);
    if (value === null) {
      setError('Expresión no válida. Revisa paréntesis y operadores.');
      setResult('');
      return;
    }
    const formatted = formatNumber(value);
    setResult(formatted);
    setError('');
    setHistory((prev) =>
      [{ expression, result: formatted, ts: Date.now() }, ...prev].slice(0, 8)
    );
  };

  const handleButton = (value: string) => {
    if (value === 'C') return clear();
    if (value === 'BACK') return backspace();
    if (value === 'EQ') return evaluate();
    append(value);
  };

  // Soporte de teclado
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      // No interferir si el usuario está escribiendo en otro input
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return;

      if (/^[0-9.]$/.test(e.key)) {
        e.preventDefault();
        append(e.key);
      } else if (['+', '-', '*', '/', '(', ')', '%'].includes(e.key)) {
        e.preventDefault();
        append(e.key);
      } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        evaluate();
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        backspace();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        clear();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expression]);

  const copyResult = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setError('No se pudo copiar al portapapeles.');
    }
  };

  const useHistoryEntry = (entry: CalcEntry) => {
    setExpression(entry.expression);
    setResult(entry.result);
    setError('');
  };

  return (
    <div className="mx-auto max-w-md space-y-4">
      {/* PANTALLA */}
      <div
        ref={displayRef}
        className="rounded-2xl border border-slate-700 bg-slate-950 p-4"
      >
        <div
          className="min-h-[2rem] break-all text-right font-mono text-lg text-slate-300"
          aria-label="Expresión actual"
        >
          {expression || <span className="text-slate-600">0</span>}
        </div>
        <div
          className="mt-2 break-all text-right font-mono text-3xl font-bold text-cyan-300"
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          {result || (error ? '—' : '')}
        </div>
        {error && (
          <p className="mt-2 text-right text-xs text-rose-300" role="alert">
            {error}
          </p>
        )}
        {result && (
          <div className="mt-2 flex justify-end">
            <button
              type="button"
              onClick={copyResult}
              className="rounded-lg border border-slate-700 px-2.5 py-1 text-xs text-slate-300 transition hover:border-cyan-700 hover:text-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            >
              {copied ? '✓ Copiado' : 'Copiar resultado'}
            </button>
          </div>
        )}
      </div>

      {/* TECLADO */}
      <div
        className="grid grid-cols-4 gap-2"
        role="group"
        aria-label="Teclado de calculadora"
      >
        {BUTTONS.map((btn) => {
          const base =
            'rounded-xl px-3 py-3 text-base font-semibold transition focus:outline-none focus:ring-2 focus:ring-cyan-400';
          const styles =
            btn.kind === 'num'
              ? 'bg-slate-900 border border-slate-700 text-white hover:bg-slate-800'
              : btn.kind === 'op'
                ? 'bg-slate-800 border border-slate-700 text-cyan-300 hover:bg-slate-700'
                : btn.kind === 'eq'
                  ? 'bg-cyan-500 text-slate-950 hover:bg-cyan-400'
                  : 'bg-slate-900 border border-slate-700 text-slate-300 hover:bg-slate-800';

          return (
            <button
              key={btn.value}
              type="button"
              onClick={() => handleButton(btn.value)}
              className={`${base} ${styles}`}
              aria-label={
                btn.value === 'BACK'
                  ? 'Borrar último carácter'
                  : btn.value === 'EQ'
                    ? 'Calcular resultado'
                    : btn.label
              }
            >
              {btn.label}
            </button>
          );
        })}
      </div>

      {/* AYUDA PEDAGÓGICA */}
      <div className="rounded-xl border border-amber-800/60 bg-amber-950/30 p-3 text-xs leading-relaxed text-amber-100">
        <p>
          <strong>💡 Cómo funciona el botón %:</strong> divide el número anterior
          entre 100. Por ejemplo, <code>200 × 30%</code> se calcula como{' '}
          <code>200 × 0.3 = 60</code>. Si quieres sumar un 15% a 40, escribe{' '}
          <code>40 + 40 × 15%</code>.
        </p>
      </div>

      {/* HISTORIAL */}
      {history.length > 0 && (
        <section
          aria-labelledby="calc-history-title"
          className="rounded-xl border border-slate-700 bg-slate-900 p-3"
        >
          <div className="flex items-center justify-between">
            <h2
              id="calc-history-title"
              className="text-xs font-semibold uppercase tracking-wide text-slate-400"
            >
              Historial
            </h2>
            <button
              type="button"
              onClick={() => setHistory([])}
              className="text-xs text-slate-400 hover:text-rose-300 focus:outline-none focus:ring-2 focus:ring-rose-400 rounded"
            >
              Limpiar
            </button>
          </div>
          <ul className="mt-2 space-y-1.5">
            {history.map((entry) => (
              <li key={entry.ts}>
                <button
                  type="button"
                  onClick={() => useHistoryEntry(entry)}
                  className="flex w-full items-baseline justify-between gap-3 rounded-lg px-2 py-1.5 text-left font-mono text-xs text-slate-300 transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  aria-label={`Reutilizar cálculo: ${entry.expression} = ${entry.result}`}
                >
                  <span className="truncate text-slate-400">
                    {entry.expression}
                  </span>
                  <span className="font-bold text-cyan-300">
                    = {entry.result}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}