export interface ComicPanel {
  emoji: string;
  caption: string;
}

export interface MathComic {
  id: string;
  title: string;
  description: string;
  panels: ComicPanel[];
}

export const MATH_COMICS: MathComic[] = [
  {
    id: 'comic-01',
    title: 'La suma perfecta',
    description: 'Cuando el examen dice "sin calculadora".',
    panels: [
      { emoji: '📝', caption: 'Examen: "Calcula sin calculadora"' },
      { emoji: '😰', caption: 'Ves: √289 × π ÷ e' },
      { emoji: '😎', caption: 'Recuerdas que π/e ≈ 1…' },
      { emoji: '🎉', caption: 'Y que √289 = 17. ¡A por ello!' },
    ],
  },
  {
    id: 'comic-02',
    title: 'La pizza perfecta',
    description: 'Matemáticas aplicadas a la cena.',
    panels: [
      { emoji: '🍕', caption: 'Pizza para 4 personas' },
      { emoji: '🤔', caption: '¿Cuántas rebanadas come cada uno?' },
      { emoji: '📐', caption: 'Si el área es πr² y el radio mide 15 cm…' },
      { emoji: '😅', caption: 'Mejor la partimos a ojo. Total, es redonda.' },
    ],
  },
  {
    id: 'comic-03',
    title: 'El chiste del 6 y el 7',
    description: 'El clásico que nunca falla.',
    panels: [
      { emoji: '6️⃣', caption: '¿Por qué el 6 tenía miedo del 7?' },
      { emoji: '7️⃣', caption: 'Porque 7, 8, 9…' },
      { emoji: '9️⃣', caption: '¡Yo no fui!' },
      { emoji: '😂', caption: 'El clásico que nunca falla.' },
    ],
  },
  {
    id: 'comic-04',
    title: 'Pitágoras en casa',
    description: 'El teorema en la vida real.',
    panels: [
      { emoji: '📺', caption: '¿Para qué sirve el teorema de Pitágoras?' },
      { emoji: '🪜', caption: 'Para saber si la escalera cabe en el hueco.' },
      { emoji: '📐', caption: 'O si la tele entra recta.' },
      { emoji: '😎', caption: 'Y para presumir en la escuela.' },
    ],
  },
  {
    id: 'comic-05',
    title: 'La vida de π',
    description: '3.1415926535…',
    panels: [
      { emoji: '🥧', caption: '¡Hoy es el Día de π! (14 de marzo)' },
      { emoji: '🎂', caption: 'Sopla las velas a las 1:59:26' },
      { emoji: '🤯', caption: 'Y aún así, π sigue sin terminar' },
      { emoji: '♾️', caption: 'Irracional por naturaleza.' },
    ],
  },
  {
    id: 'comic-06',
    title: 'Estudiar vs aprobar',
    description: 'El dilema del estudiante.',
    panels: [
      { emoji: '📚', caption: 'Estudias 5 horas para el examen' },
      { emoji: '😴', caption: 'Llegas sin dormir' },
      { emoji: '❓', caption: 'Pregunta 1: "¿Cuánto es 2+2?"' },
      { emoji: '🤯', caption: 'Y dudas… ¿y si es 5? ¡Socorro!' },
    ],
  },
];