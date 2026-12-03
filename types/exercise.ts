export type DifficultyLevel = 'base' | 'intermedio' | 'reto';

export type MathTopic =
  | 'porcentajes'
  | 'ecuaciones'
  | 'proporcionalidad'
  | 'geometria'
  | 'fracciones';

export interface ExerciseHint {
  id: string;
  label: string;
  content: string;
}

export interface MathExercise {
  id: string;
  topic: MathTopic;
  level: DifficultyLevel;
  title: string;
  contextBadge: string;
  prompt: string;
  visualAid: string;
  expectedAnswer: number;
  tolerance?: number;
  unit?: string;
  hints: ExerciseHint[];
  successMessage: string;
  commonMistakeHint: string;
  stepByStepSolution: string[];
}