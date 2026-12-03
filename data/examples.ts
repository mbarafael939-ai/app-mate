export interface WorkedExample {
  id: string;
  title: string;
  problem: string;
  solution: string[];
}

export const WORKED_EXAMPLES: WorkedExample[] = [
  {
    id: 'ex-01',
    title: 'Porcentaje de descuento',
    problem:
      'Una chamarra cuesta $800 MXN y tiene 30% de descuento. ¿Cuánto pagas?',
    solution: [
      'Descuento = 800 × 0.30 = $240',
      'Precio final = 800 − 240 = $560',
    ],
  },
  {
    id: 'ex-02',
    title: 'Ecuación de un paso',
    problem: 'Resuelve: x + 7 = 15',
    solution: [
      'Resta 7 en ambos lados: x = 15 − 7',
      'x = 8',
    ],
  },
  {
    id: 'ex-03',
    title: 'Proporcionalidad directa',
    problem:
      'Si 3 kg de manzanas cuestan $45, ¿cuánto cuestan 5 kg?',
    solution: [
      'Precio por kg = 45 ÷ 3 = $15',
      'Precio de 5 kg = 5 × 15 = $75',
    ],
  },
];