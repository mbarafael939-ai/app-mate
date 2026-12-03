export type JokeCategory = 'clásico' | 'álgebra' | 'geometría' | 'general';

export interface MathJoke {
  id: string;
  category: JokeCategory;
  setup: string;
  punchline: string;
}

export const MATH_JOKES: MathJoke[] = [
  {
    id: 'j-01',
    category: 'clásico',
    setup: '¿Por qué el 6 tenía miedo del 7?',
    punchline: 'Porque el 7 se comió al 9… (7, 8, 9: ¡se comió a nueve!).',
  },
  {
    id: 'j-02',
    category: 'álgebra',
    setup: '¿Cuál es el colmo de un matemático?',
    punchline: 'Tener una hija imaginaria (√−1).',
  },
  {
    id: 'j-03',
    category: 'geometría',
    setup: '¿Qué es un oso polar?',
    punchline: 'Un oso cartesiano: está en el punto (0, 0).',
  },
  {
    id: 'j-04',
    category: 'álgebra',
    setup: '¿Qué le dice un número imaginario a otro?',
    punchline: 'Te veo un poco complejo.',
  },
  {
    id: 'j-05',
    category: 'geometría',
    setup: '¿Qué le dice una recta a otra recta?',
    punchline: 'Nos vemos en el punto de intersección… si es que nos cruzamos.',
  },
  {
    id: 'j-06',
    category: 'general',
    setup: '¿Por qué π nunca termina su tesis?',
    punchline: 'Porque es irracional.',
  },
  {
    id: 'j-07',
    category: 'geometría',
    setup: '¿Cuál es el número favorito de las abejas?',
    punchline: 'El 6: sus panales son hexágonos.',
  },
  {
    id: 'j-08',
    category: 'general',
    setup: '¿Por qué el 0 fue al psicólogo?',
    punchline: 'Porque se sentía vacío.',
  },
  {
    id: 'j-09',
    category: 'álgebra',
    setup: '¿Qué le dice una asíntota a otra?',
    punchline: 'Nunca nos vamos a tocar… pero estamos hechas la una para la otra.',
  },
  {
    id: 'j-10',
    category: 'general',
    setup: '¿Cuánto es 6 × 7?',
    punchline: '42. Y sí: la respuesta a la vida, el universo y todo lo demás.',
  },
  {
    id: 'j-11',
    category: 'álgebra',
    setup: '¿Qué hace una derivada cuando se casa?',
    punchline: 'Se deriva al altar con su función original.',
  },
  {
    id: 'j-12',
    category: 'general',
    setup: 'El 8 le dice al 0: "¡Qué cinturón tan bonito!".',
    punchline: 'Y el 0 responde: "Gracias, me costó 10" (¡el 1 con el 0 al lado!).',
  },
];