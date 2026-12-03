'use client';

import Link from 'next/link';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MATH_EXERCISES } from '@/data/exercises';
import { ExerciseCard } from '@/components/ExerciseCard';
import type { DifficultyLevel, MathTopic } from '@/types/exercise';

/* ---------- CONSTANTES ---------- */
const STORAGE_KEY = 'mate-progress-v1';
const SAVED_INDICATOR_MS = 1800;

const TOPIC_LABELS: Record<MathTopic, string> = {
  porcentajes: 'Porcentajes',
  ecuaciones: 'Ecuaciones',
  proporcionalidad: 'Proporcionalidad',
  geometria: 'Geometría',
  fracciones: 'Fracciones',
};

const LEVEL_LABELS: Record<DifficultyLevel, string> = {
  base: 'Básico',
  intermedio: 'Intermedio',
  reto: 'Reto',
};

const TOPICS: MathTopic[] = [
  'porcentajes',
  'ecuaciones',
  'proporcionalidad',
  'geometria',
  'fracciones',
];
const LEVELS: DifficultyLevel[] = ['base', 'intermedio', 'reto'];

/* ---------- HOOK DE PROGRESO PERSISTIDO ---------- */
interface StoredProgress {
  currentIndex: number;
  completedIds: string[];
}

function usePersistedProgress() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set());
  const [hydrated, setHydrated] = useState(false);
  const [savedAt, setSavedAt] = useState<number | null>(null);
  const isFirstSave = useRef(true);

  // Cargar desde localStorage al montar
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const data = JSON.parse(raw) as Partial<StoredProgress>;
        if (typeof data.currentIndex === 'number' && data.currentIndex >= 0) {
          setCurrentIndex(data.currentIndex);
        }
        if (Array.isArray(data.completedIds)) {
          setCompletedIds(
            new Set(
              data.completedIds.filter((x): x is string => typeof x === 'string')
            )
          );
        }
      }
    } catch {
      // localStorage corrupto o deshabilitado: empezamos limpio
    }
    setHydrated(true);
  }, []);

  // Guardar cambios
  useEffect(() => {
    if (!hydrated) return;
    try {
      const payload: StoredProgress = {
        currentIndex,
        completedIds: Array.from(completedIds),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      // No mostramos el indicador en la primera sincronización
      // (viene de la carga inicial, no de una acción del usuario)
      if (!isFirstSave.current) {
        setSavedAt(Date.now());
      }
      isFirstSave.current = false;
    } catch {
      // cuota llena: se ignora silenciosamente
    }
  }, [currentIndex, completedIds, hydrated]);

  const handleCompleted = useCallback((id: string) => {
    setCompletedIds((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  }, []);

  const goToPrevious = useCallback(() => {
    setCurrentIndex((i) => Math.max(0, i - 1));
  }, []);

  const goToNext = useCallback(() => {
    setCurrentIndex((i) => i + 1);
  }, []);

  const reset = useCallback(() => {
    setCurrentIndex(0);
    setCompletedIds(new Set());
    // El efecto de guardado persistirá el estado vacío
  }, []);

  return {
    currentIndex,
    setCurrentIndex,
    completedIds,
    handleCompleted,
    goToPrevious,
    goToNext,
    reset,
    hydrated,
    savedAt,
  };
}

/* ---------- SUBCOMPONENTE DE FILTROS ---------- */
interface FilterOption {
  value: string;
  label: string;
}

function FilterRow({
  label,
  options,
  active,
  onChange,
}: {
  label: string;
  options: FilterOption[];
  active: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <span className="mb-1 block text-xs font-medium uppercase tracking-wide text-slate-400">
        {label}
      </span>
      <div
        className="flex flex-wrap gap-1.5"
        role="radiogroup"
        aria-label={`Filtro por ${label}`}
      >
        {options.map((opt) => {
          const isActive = opt.value === active;
          return (
            <button
              key={opt.value}
              type="button"
              role="radio"
              aria-checked={isActive}
              onClick={() => onChange(opt.value)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                isActive
                  ? 'border-cyan-500 bg-cyan-950 text-cyan-200'
                  : 'border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-600 hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- PÁGINA ---------- */
export default function PracticePage() {
  const [topicFilter, setTopicFilter] = useState<MathTopic | 'all'>('all');
  const [levelFilter, setLevelFilter] = useState<DifficultyLevel | 'all'>('all');
  const [showSaved, setShowSaved] = useState(false);

  const {
    currentIndex,
    setCurrentIndex,
    completedIds,
    handleCompleted,
    goToPrevious,
    goToNext,
    reset,
    hydrated,
    savedAt,
  } = usePersistedProgress();

  // Lista filtrada
  const filteredExercises = useMemo(() => {
    return MATH_EXERCISES.filter((ex) => {
      if (topicFilter !== 'all' && ex.topic !== topicFilter) return false;
      if (levelFilter !== 'all' && ex.level !== levelFilter) return false;
      return true;
    });
  }, [topicFilter, levelFilter]);

  // Red de seguridad: si el índice queda fuera de rango, lo ajustamos
  useEffect(() => {
    if (filteredExercises.length === 0) return;
    if (currentIndex >= filteredExercises.length) {
      setCurrentIndex(filteredExercises.length - 1);
    }
  }, [filteredExercises.length, currentIndex, setCurrentIndex]);

  // Resetear índice al cambiar filtros (UX: siempre empezar arriba)
  const handleTopicChange = (topic: MathTopic | 'all') => {
    setTopicFilter(topic);
    setCurrentIndex(0);
  };
  const handleLevelChange = (level: DifficultyLevel | 'all') => {
    setLevelFilter(level);
    setCurrentIndex(0);
  };
  const clearFilters = () => {
    setTopicFilter('all');
    setLevelFilter('all');
    setCurrentIndex(0);
  };

  // Indicador de "guardado" efímero
  useEffect(() => {
    if (!savedAt) return;
    setShowSaved(true);
    const timer = setTimeout(() => setShowSaved(false), SAVED_INDICATOR_MS);
    return () => clearTimeout(timer);
  }, [savedAt]);

  const handleReset = () => {
    if (
      !window.confirm(
        '¿Reiniciar todo el progreso?\n\nSe perderán los ejercicios resueltos y volverás al inicio.'
      )
    ) {
      return;
    }
    reset();
  };

  const currentExercise = filteredExercises[currentIndex] ?? null;
  const isFirst = currentIndex === 0;
  const isLast = currentIndex >= filteredExercises.length - 1;
  const hasActiveFilter = topicFilter !== 'all' || levelFilter !== 'all';
  const totalCompleted = completedIds.size;

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="bg-slate-950 px-4 py-8 text-slate-100 sm:px-6"
    >
      <div className="mx-auto max-w-2xl space-y-6">
        {/* BREADCRUMB */}
        <nav aria-label="Ruta de navegación" className="text-sm text-slate-400">
          <Link
            href="/"
            className="inline-flex items-center gap-1 rounded hover:text-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          >
            ← Volver al inicio
          </Link>
        </nav>

        {/* HEADER */}
        <header className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
            Guía interactiva · Educación secundaria
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Práctica matemática sin presión
          </h1>
          <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
            Avanza a tu ritmo, usa pistas cuando lo necesites y revisa cada paso para afianzar
            lo que ya sabes. Tu progreso se guarda automáticamente en este dispositivo.
          </p>
        </header>

        {/* FILTROS */}
        <section
          aria-labelledby="filters-title"
          className="space-y-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-4"
        >
          <div className="flex items-center justify-between gap-3">
            <h2 id="filters-title" className="text-sm font-semibold text-white">
              Filtrar ejercicios
            </h2>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={clearFilters}
                className="rounded-lg border border-slate-700 px-2.5 py-1 text-xs text-slate-300 transition hover:border-cyan-700 hover:text-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              >
                Quitar filtros
              </button>
            )}
          </div>

          <FilterRow
            label="Tema"
            options={[
              { value: 'all', label: 'Todos' },
              ...TOPICS.map((t) => ({ value: t, label: TOPIC_LABELS[t] })),
            ]}
            active={topicFilter}
            onChange={(v) => handleTopicChange(v as MathTopic | 'all')}
          />
          <FilterRow
            label="Nivel"
            options={[
              { value: 'all', label: 'Todos' },
              ...LEVELS.map((l) => ({ value: l, label: LEVEL_LABELS[l] })),
            ]}
            active={levelFilter}
            onChange={(v) => handleLevelChange(v as DifficultyLevel | 'all')}
          />

          <p className="text-xs text-slate-400">
            Mostrando{' '}
            <strong className="text-slate-200">{filteredExercises.length}</strong> de{' '}
            {MATH_EXERCISES.length} ejercicios
            {hasActiveFilter && ' con los filtros activos'}.
          </p>
        </section>

        {/* PROGRESO + INDICADOR DE GUARDADO */}
        <section
          aria-label="Progreso de la sesión"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-3 text-sm"
        >
          <span>
            {filteredExercises.length > 0 ? (
              <>
                Ejercicio <strong>{currentIndex + 1}</strong> de{' '}
                <strong>{filteredExercises.length}</strong>
              </>
            ) : (
              <span>Sin ejercicios que coincidan</span>
            )}
          </span>
          <div className="flex items-center gap-3">
            <span className="text-emerald-300">
              Resueltos: <strong>{totalCompleted}</strong> / {MATH_EXERCISES.length}
            </span>
            {showSaved && (
              <span
                role="status"
                aria-live="polite"
                className="flex items-center gap-1 text-xs text-emerald-400"
              >
                <span aria-hidden="true">✓</span> Guardado
              </span>
            )}
          </div>
        </section>

        {/* EJERCICIO O EMPTY STATE */}
        {filteredExercises.length === 0 ? (
          <div className="rounded-2xl border border-slate-700 bg-slate-900 p-6 text-center">
            <p className="text-3xl" aria-hidden="true">
              🔍
            </p>
            <h3 className="mt-2 font-semibold text-white">Sin coincidencias</h3>
            <p className="mt-1 text-sm text-slate-300">
              Prueba con otros filtros o restablece para ver todos los ejercicios.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 rounded-xl bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-300"
            >
              Ver todos los ejercicios
            </button>
          </div>
        ) : (
          currentExercise &&
          hydrated && (
            <ExerciseCard
              key={currentExercise.id}
              exercise={currentExercise}
              onCompleted={handleCompleted}
            />
          )
        )}

        {/* NAVEGACIÓN ENTRE EJERCICIOS */}
        {filteredExercises.length > 0 && (
          <nav
            aria-label="Navegación entre ejercicios"
            className="flex items-center justify-between gap-4 pt-1"
          >
            <button
              type="button"
              onClick={goToPrevious}
              disabled={isFirst}
              className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            >
              ← Anterior
            </button>
            <button
              type="button"
              onClick={goToNext}
              disabled={isLast}
              className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            >
              Siguiente →
            </button>
          </nav>
        )}

        {/* RESET */}
        {totalCompleted > 0 && (
          <div className="text-center">
            <button
              type="button"
              onClick={handleReset}
              className="rounded-lg px-3 py-1.5 text-xs text-slate-400 underline-offset-2 transition hover:text-rose-300 hover:underline focus:outline-none focus:ring-2 focus:ring-rose-400"
            >
              Reiniciar progreso
            </button>
          </div>
        )}
      </div>
    </main>
  );
}