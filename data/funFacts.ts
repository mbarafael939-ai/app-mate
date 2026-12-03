export interface FunFact {
  id: string;
  emoji: string;
  title: string;
  content: string;
}

export const FUN_FACTS: FunFact[] = [
  {
    id: 'ff-01',
    emoji: '🔢',
    title: '0.999… es igual a 1',
    content:
      'Aunque parezca increíble, 0.999999… (con infinitos nueves) es exactamente igual a 1. Si x = 0.999…, entonces 10x = 9.999…, y 10x − x = 9. Por tanto x = 1. No es "casi 1": es 1.',
  },
  {
    id: 'ff-02',
    emoji: '🐝',
    title: 'Las abejas saben geometría',
    content:
      'Los panales están formados por hexágonos perfectos porque esa figura cubre más área usando la menor cantidad de cera. Evolución + matemáticas = eficiencia.',
  },
  {
    id: 'ff-03',
    emoji: '🎂',
    title: 'La paradoja del cumpleaños',
    content:
      'En un grupo de solo 23 personas hay más del 50% de probabilidad de que dos cumplan años el mismo día. Con 70 personas, la probabilidad supera el 99.9%.',
  },
  {
    id: 'ff-04',
    emoji: '🔍',
    title: 'El número de Google',
    content:
      'La empresa debe su nombre al "googol": un 1 seguido de 100 ceros (10¹⁰⁰). Aun así, es diminuto comparado con el infinito.',
  },
  {
    id: 'ff-05',
    emoji: '❄️',
    title: 'La geometría del copo de nieve',
    content:
      'Los copos tienen simetría hexagonal porque las moléculas de H₂O se congelan formando hexágonos a nivel molecular. Física y geometría de la mano.',
  },
  {
    id: 'ff-06',
    emoji: '📐',
    title: 'Pitágoras no inventó su teorema',
    content:
      'Los babilonios ya lo conocían más de 1000 años antes que Pitágoras. También lo usaban egipcios y chinos. Él solo lo popularizó.',
  },
  {
    id: 'ff-07',
    emoji: '🚕',
    title: 'El número taxi: 1729',
    content:
      'Ramanujan dijo que 1729 era "muy interesante": es el número más pequeño expresable como suma de dos cubos de dos formas: 1³ + 12³ = 9³ + 10³.',
  },
  {
    id: 'ff-08',
    emoji: '🎨',
    title: 'La proporción áurea en el arte',
    content:
      'φ ≈ 1.618 aparece en el Partenón, la Gioconda y hasta en las tarjetas de crédito. El arte y la naturaleza la usan sin saberlo.',
  },
  {
    id: 'ff-09',
    emoji: '7️⃣',
    title: 'El 7 es el número más popular',
    content:
      'Encuestas mundiales muestran que la mayoría de la gente elige el 7 como su número favorito, por su presencia en cultura, religión y deporte.',
  },
  {
    id: 'ff-10',
    emoji: '🤖',
    title: 'Las matemáticas de la IA',
    content:
      'Cada consulta a un asistente de IA ejecuta millones de operaciones de álgebra lineal y cálculo. Matrices y vectores son el idioma de la inteligencia artificial.',
  },
];