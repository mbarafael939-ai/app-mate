'use client';

import React, { useState, useRef, useEffect } from 'react';
import { MathExercise } from '@/types/exercise';

interface ExerciseCardProps {
  exercise: MathExercise;
  onCompleted?: (exerciseId: string) => void;
}

export function ExerciseCard({ exercise, onCompleted }: ExerciseCardProps) {
  const [userInput, setUserInput] = useState('');
  const [revealedHints, setRevealedHints] = useState(0);
  const [showVisualAid, setShowVisualAid] = useState(true);
  const [showSolution, setShowSolution] = useState(false);
  const [status, setStatus] = useState<'idle' | 'correct' | 'retry'>('idle');
  const [feedback, setFeedback] = useState('');

  // 1. Referencia para el contenedor de feedback (aria-live persistente)
  const feedbackRef = useRef<HTMLDivElement>(null);
  // 2. Referencia para el panel de solución (para gestionar el foco)
  const solutionRef = useRef<HTMLDivElement>(null);

  // 3. Anunciar el feedback a lectores de pantalla de forma fiable
  useEffect(() => {
    if (feedback && feedbackRef.current) {
      feedbackRef.current.textContent = feedback;
    }
  }, [feedback]);

  const handleCheckAnswer = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = Number(userInput.replace(',', '.').trim());

    if (Number.isNaN(parsed) || userInput.trim() === '') {
      setStatus('retry');
      setFeedback('Escribe un número válido para comprobar tu respuesta.');
      return;
    }

    const tol = exercise.tolerance ?? 0.001;
    const isMatch = Math.abs(parsed - exercise.expectedAnswer) <= tol;

    if (isMatch) {
      setStatus('correct');
      setFeedback(exercise.successMessage);
      onCompleted?.(exercise.id);
    } else {
      setStatus('retry');
      setFeedback(exercise.commonMistakeHint);
    }
  };

  const handleNextHint = () => {
    if (revealedHints < exercise.hints.length) {
      setRevealedHints((prev) => prev + 1);
    }
  };

  // 4. Mover el foco al panel de solución cuando se muestra
  const handleToggleSolution = () => {
    const newShowSolution = !showSolution;
    setShowSolution(newShowSolution);
    if (newShowSolution) {
      // Esperar al siguiente render para que el panel exista en el DOM
      setTimeout(() => solutionRef.current?.focus(), 0);
    }
  };

  // 5. Descripciones accesibles para el input (pistas + feedback)
  const inputDescribedBy = [
    revealedHints > 0 ? `hints-${exercise.id}` : null,
    feedback ? `feedback-${exercise.id}` : null,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <article
      aria-labelledby={`title-${exercise.id}`}
      className="w-full rounded-2xl border border-slate-700 bg-slate-900 p-5 text-slate-100 shadow-sm sm:p-6"
    >
      {/* ... (cabecera y título se mantienen) ... */}

      <p className="mt-2 text-base leading-relaxed text-slate-200">
        {exercise.prompt}
      </p>

      {showVisualAid && (
        <div className="mt-4 rounded-xl border border-indigo-800/60 bg-indigo-950/40 p-3.5 text-sm leading-relaxed text-indigo-100">
          <strong className="font-semibold">Idea visual:</strong> {exercise.visualAid}
        </div>
      )}

      <form onSubmit={handleCheckAnswer} className="mt-5 space-y-4">
        <div>
          <label
            htmlFor={`input-${exercise.id}`}
            className="block text-sm font-medium text-slate-200"
          >
            Tu respuesta {exercise.unit ? `(${exercise.unit})` : ''}
          </label>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <input
              id={`input-${exercise.id}`}
              type="text"
              inputMode="decimal"
              value={userInput}
              onChange={(e) => {
                setUserInput(e.target.value);
                if (status !== 'idle') setStatus('idle');
              }}
              placeholder="Ej. 450"
              // 6. Vincular el input con pistas y feedback para lectores de pantalla
              aria-describedby={inputDescribedBy || undefined}
              aria-invalid={status === 'retry' ? true : undefined}
              className="w-full rounded-xl border border-slate-600 bg-slate-950 px-4 py-3 text-base text-white placeholder-slate-400 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 sm:max-w-xs"
            />
            <button
              type="submit"
              className="rounded-xl bg-cyan-500 px-5 py-3 text-base font-semibold text-slate-950 transition hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-300"
            >
              Comprobar respuesta
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {/* ... (botones de pista y solución, actualizando el de solución) ... */}
          <button
            type="button"
            onClick={handleToggleSolution}
            /* ... */
          >
            {showSolution ? 'Ocultar paso a paso' : 'Ver resolución paso a paso'}
          </button>
        </div>
      </form>

      {/* 7. Las pistas ahora tienen un ID para ser referenciadas por el input */}
      {revealedHints > 0 && (
        <div id={`hints-${exercise.id}`} className="mt-4 space-y-2" aria-label="Pistas desbloqueadas">
          {exercise.hints.slice(0, revealedHints).map((hint) => (
            <div
              key={hint.id}
              className="rounded-xl border border-amber-800/60 bg-amber-950/30 p-3 text-sm text-amber-100"
            >
              <p className="font-semibold">{hint.label}</p>
              <p className="mt-1 leading-relaxed">{hint.content}</p>
            </div>
          ))}
        </div>
      )}

      {/* 8. Contenedor de feedback persistente para aria-live fiable */}
      <div
        ref={feedbackRef}
        id={`feedback-${exercise.id}`}
        role="status"
        aria-live="polite"
        className="sr-only" // Oculto visualmente, pero accesible
      />

      {/* Feedback visual (el que ya tenías) */}
      {feedback && (
        <div
          className={`mt-4 flex items-start gap-2.5 rounded-xl border p-3.5 text-sm leading-relaxed ${
            status === 'correct'
              ? 'border-emerald-700 bg-emerald-950/50 text-emerald-100'
              : 'border-rose-700 bg-rose-950/50 text-rose-100'
          }`}
        >
          <span aria-hidden="true" className="font-bold">
            {status === 'correct' ? '✓' : '↺'}
          </span>
          <span>{feedback}</span>
        </div>
      )}

      {/* 9. Panel de solución con foco gestionado */}
      {showSolution && (
        <div
          ref={solutionRef}
          tabIndex={-1}
          className="mt-4 rounded-xl border border-slate-700 bg-slate-950/80 p-4 text-sm text-slate-200 outline-none"
        >
          <p className="font-semibold text-white">Resolución guiada:</p>
          <ol className="mt-2 list-decimal space-y-1.5 pl-5 leading-relaxed">
            {exercise.stepByStepSolution.map((step, idx) => (
              <li key={idx}>{step}</li>
            ))}
          </ol>
        </div>
      )}
    </article>
  );
}