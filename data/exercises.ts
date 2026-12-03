import { MathExercise } from '@/types/exercise';

export const MATH_EXERCISES: MathExercise[] = [
  /* ============ NIVEL BASE ============ */
  {
    id: 'pct-audifonos-01',
    topic: 'porcentajes',
    level: 'base',
    title: 'Descuento en tus audífonos nuevos',
    contextBadge: 'Compras y porcentajes',
    prompt:
      'Unos audífonos cuestan $600 MXN y tienen un 25% de descuento. ¿Cuánto pagarás finalmente con el descuento aplicado?',
    visualAid:
      'Piensa en el 100% como $600 MXN divididos en 4 partes iguales del 25%: cada parte vale $150 MXN.',
    expectedAnswer: 450,
    unit: 'MXN',
    hints: [
      {
        id: 'h1',
        label: 'Pista 1: ¿Qué es el 25%?',
        content:
          'El 25% equivale a una cuarta parte (25 / 100 = 0.25). Primero calcula cuánto dinero te ahorras.',
      },
      {
        id: 'h2',
        label: 'Pista 2: Monto del descuento',
        content:
          'Multiplica 600 × 0.25 para obtener el descuento en pesos, y luego réstalo a los $600 MXN.',
      },
    ],
    successMessage:
      '¡Muy bien! El 25% de $600 son $150 de descuento; al restarlos quedan $450 MXN.',
    commonMistakeHint:
      'Revisa si calculaste solo el descuento ($150) o si lo sumaste en lugar de restarlo al precio original ($600).',
    stepByStepSolution: [
      'Calculamos el 25% de 600: 600 × 0.25 = 150 MXN de descuento.',
      'Restamos el descuento al precio inicial: 600 - 150 = 450 MXN.',
    ],
  },
  {
    id: 'eq-recarga-02',
    topic: 'ecuaciones',
    level: 'base',
    title: 'Equilibrando el saldo de datos',
    contextBadge: 'Álgebra en la vida diaria',
    prompt:
      'Tenías x GB de datos. Usaste 3 GB viendo videos y te quedaron 7 GB. ¿Cuántos GB tenías al principio (valor de x)?',
    visualAid:
      'Modelo en balanza: si al quitar 3 GB quedan 7 GB, al devolver esos 3 GB recuperas el total inicial.',
    expectedAnswer: 10,
    unit: 'GB',
    hints: [
      {
        id: 'h1',
        label: 'Pista 1: Escribe la ecuación',
        content: 'La situación se representa como x - 3 = 7.',
      },
      {
        id: 'h2',
        label: 'Pista 2: Operación inversa',
        content: 'Para dejar sola a x, suma 3 en ambos lados de la igualdad.',
      },
    ],
    successMessage: '¡Excelente! Si x - 3 = 7, entonces x = 7 + 3 = 10 GB.',
    commonMistakeHint:
      'Cuando un número está restando (-3), para despejar x se suma (+3), no se vuelve a restar.',
    stepByStepSolution: [
      'Planteamos la ecuación: x - 3 = 7.',
      'Sumamos 3 a ambos lados: x = 7 + 3 = 10.',
    ],
  },
  {
    id: 'pct-aumento-03',
    topic: 'porcentajes',
    level: 'base',
    title: 'El precio de la papa subió',
    contextBadge: 'Economía cotidiana',
    prompt:
      'El kilo de papa costaba $40 MXN y subió un 15%. ¿Cuál es el nuevo precio por kilo?',
    visualAid:
      'El nuevo precio es el 100% original ($40) más el 15% de aumento. Es decir, pagas el 115% del precio anterior.',
    expectedAnswer: 46,
    unit: 'MXN',
    hints: [
      {
        id: 'h1',
        label: 'Pista 1: Calcula el aumento',
        content: 'El 15% de 40 se calcula como 40 × 0.15.',
      },
      {
        id: 'h2',
        label: 'Pista 2: Suma al precio original',
        content:
          'Una vez que tengas el aumento, súmalo al precio original (no lo restes como en un descuento).',
      },
    ],
    successMessage:
      '¡Correcto! El aumento es 40 × 0.15 = $6, entonces el nuevo precio es 40 + 6 = $46 MXN.',
    commonMistakeHint:
      'Revisa si restaste el aumento en lugar de sumarlo. Los aumentos SUMAN, los descuentos RESTAN.',
    stepByStepSolution: [
      'Calculamos el 15% de 40: 40 × 0.15 = 6 MXN.',
      'Sumamos el aumento al precio original: 40 + 6 = 46 MXN.',
    ],
  },

  /* ============ NIVEL INTERMEDIO ============ */
  {
    id: 'eq-dos-pasos-04',
    topic: 'ecuaciones',
    level: 'intermedio',
    title: 'El doble más cinco',
    contextBadge: 'Álgebra de dos pasos',
    prompt: 'Resuelve la ecuación: 2x + 5 = 17. ¿Cuánto vale x?',
    visualAid:
      'Imagina una balanza: a la izquierda hay 2 bolsas iguales (x) y 5 monedas; a la derecha, 17 monedas. Primero quita 5 monedas de ambos lados; luego reparte lo que queda en 2 grupos iguales.',
    expectedAnswer: 6,
    hints: [
      {
        id: 'h1',
        label: 'Pista 1: Deshaz la suma',
        content:
          'El "+5" está sumando. Para quitarlo, resta 5 en ambos lados de la ecuación.',
      },
      {
        id: 'h2',
        label: 'Pista 2: Deshaz la multiplicación',
        content:
          'Después de restar, te queda 2x = 12. Como el 2 está multiplicando, divide ambos lados entre 2.',
      },
    ],
    successMessage: '¡Muy bien! 2x + 5 = 17 → 2x = 12 → x = 6.',
    commonMistakeHint:
      'Recuerda hacer la misma operación en AMBOS lados de la ecuación. Si restas 5, réstalo también a la derecha.',
    stepByStepSolution: [
      'Restamos 5 en ambos lados: 2x = 17 - 5 = 12.',
      'Dividimos entre 2: x = 12 / 2 = 6.',
    ],
  },
  {
    id: 'pct-inverso-05',
    topic: 'porcentajes',
    level: 'intermedio',
    title: 'El precio original escondido',
    contextBadge: 'Porcentaje inverso',
    prompt:
      'Después de aplicar un 20% de descuento, una mochila te costó $400 MXN. ¿Cuál era su precio original?',
    visualAid:
      'Si pagaste $400 después de un 20% de descuento, ese $400 representa el 80% del precio original (100% - 20%).',
    expectedAnswer: 500,
    unit: 'MXN',
    hints: [
      {
        id: 'h1',
        label: 'Pista 1: ¿Qué porcentaje pagaste?',
        content:
          'Si el descuento fue del 20%, pagaste el 80% del precio original. El $400 equivale a ese 80%.',
      },
      {
        id: 'h2',
        label: 'Pista 2: Despeja el original',
        content:
          'Si 0.80 × precio = 400, entonces precio = 400 / 0.80. No multipliques, divide.',
      },
    ],
    successMessage:
      '¡Perfecto! Si pagaste $400 = 80% del original, entonces el original era 400 / 0.80 = $500 MXN.',
    commonMistakeHint:
      'Un error común es calcular el 20% de $400 y sumarlo. Pero el 20% se calcula sobre el ORIGINAL, no sobre el precio ya rebajado.',
    stepByStepSolution: [
      'El precio con descuento equivale al 80% del original: 0.80 × P = 400.',
      'Despejamos P dividiendo: P = 400 / 0.80 = 500 MXN.',
    ],
  },
  {
    id: 'prop-inversa-06',
    topic: 'proporcionalidad',
    level: 'intermedio',
    title: 'Más obreros, menos días',
    contextBadge: 'Proporcionalidad inversa',
    prompt:
      'Si 4 obreros tardan 6 días en pintar una barda, ¿cuántos días tardarán 8 obreros trabajando al mismo ritmo?',
    visualAid:
      'Al duplicar el número de obreros, el trabajo se reparte y el tiempo se reduce a la mitad. Es una proporcionalidad inversa: más trabajadores → menos días.',
    expectedAnswer: 3,
    unit: 'días',
    hints: [
      {
        id: 'h1',
        label: 'Pista 1: ¿Relación directa o inversa?',
        content:
          'Más obreros = menos tiempo. Eso es proporcionalidad INVERSA. El producto "obreros × días" se mantiene constante.',
      },
      {
        id: 'h2',
        label: 'Pista 2: Usa el producto constante',
        content:
          '4 × 6 = 24 (obreros-día totales). Entonces 8 × días = 24. Despeja los días.',
      },
    ],
    successMessage:
      '¡Bien! 4 × 6 = 24 obreros-día. Con 8 obreros: 24 / 8 = 3 días.',
    commonMistakeHint:
      'Si duplicas los obreros, NO se duplican los días: se reducen a la mitad. Aquí no aplica regla de tres directa.',
    stepByStepSolution: [
      'Calculamos el trabajo total: 4 obreros × 6 días = 24 obreros-día.',
      'Con 8 obreros: 24 / 8 = 3 días.',
    ],
  },
  {
    id: 'geo-triangulo-07',
    topic: 'geometria',
    level: 'intermedio',
    title: 'El área del triángulo',
    contextBadge: 'Geometría básica',
    prompt:
      'Un triángulo tiene 8 cm de base y 5 cm de altura. ¿Cuál es su área en cm²?',
    visualAid:
      'Un triángulo es la mitad de un rectángulo con la misma base y altura. Por eso su área es base × altura ÷ 2.',
    expectedAnswer: 20,
    unit: 'cm²',
    hints: [
      {
        id: 'h1',
        label: 'Pista 1: Fórmula del área',
        content: 'El área del triángulo es (base × altura) ÷ 2.',
      },
      {
        id: 'h2',
        label: 'Pista 2: Sustituye los valores',
        content: 'base = 8, altura = 5. Entonces: (8 × 5) ÷ 2.',
      },
    ],
    successMessage:
      '¡Correcto! Área = (8 × 5) ÷ 2 = 40 ÷ 2 = 20 cm².',
    commonMistakeHint:
      'No olvides dividir entre 2 al final. Si te dio 40, olvidaste el "÷ 2" de la fórmula.',
    stepByStepSolution: [
      'Aplicamos la fórmula: Área = (base × altura) / 2.',
      'Sustituimos: (8 × 5) / 2 = 40 / 2 = 20 cm².',
    ],
  },
  {
    id: 'frac-tercio-08',
    topic: 'fracciones',
    level: 'intermedio',
    title: 'Las dos terceras partes',
    contextBadge: 'Fracciones de una cantidad',
    prompt:
      'En una caja hay 12 chocolates. ¿Cuántos chocolates son 2/3 del total?',
    visualAid:
      'Primero divide los 12 chocolates en 3 grupos iguales (eso es 1/3). Luego toma 2 de esos grupos (eso es 2/3).',
    expectedAnswer: 8,
    unit: 'chocolates',
    hints: [
      {
        id: 'h1',
        label: 'Pista 1: Divide entre el denominador',
        content:
          'El denominador (3) te dice en cuántas partes iguales dividir: 12 ÷ 3 = 4 chocolates por parte.',
      },
      {
        id: 'h2',
        label: 'Pista 2: Multiplica por el numerador',
        content:
          'El numerador (2) te dice cuántas partes tomar: 4 × 2 = 8 chocolates.',
      },
    ],
    successMessage:
      '¡Muy bien! 12 ÷ 3 = 4 por parte, y 4 × 2 = 8 chocolates en total.',
    commonMistakeHint:
      'Ojo: 2/3 NO es lo mismo que 12 ÷ 2 × 3. Primero divide entre el denominador, luego multiplica por el numerador.',
    stepByStepSolution: [
      'Dividimos entre el denominador: 12 / 3 = 4 chocolates por tercio.',
      'Multiplicamos por el numerador: 4 × 2 = 8 chocolates.',
    ],
  },

  /* ============ NIVEL RETO ============ */
  {
    id: 'eq-parentesis-09',
    topic: 'ecuaciones',
    level: 'reto',
    title: 'Ecuación con paréntesis',
    contextBadge: 'Álgebra con distributiva',
    prompt: 'Resuelve: 3(x + 2) = 15. ¿Cuánto vale x?',
    visualAid:
      'El 3 multiplica a TODO lo que está dentro del paréntesis: al x y al 2. Aplica la propiedad distributiva antes de despejar.',
    expectedAnswer: 3,
    hints: [
      {
        id: 'h1',
        label: 'Pista 1: Distribuye el 3',
        content:
          '3(x + 2) = 3x + 6. Reemplaza el lado izquierdo por esa expresión y la ecuación queda 3x + 6 = 15.',
      },
      {
        id: 'h2',
        label: 'Pista 2: Despeja en dos pasos',
        content:
          'Ahora es como el ejercicio de dos pasos: resta 6 en ambos lados y luego divide entre 3.',
      },
    ],
    successMessage: '¡Excelente! 3(x + 2) = 15 → 3x + 6 = 15 → 3x = 9 → x = 3.',
    commonMistakeHint:
      'Un error clásico es multiplicar solo la x por 3 y olvidar el 2. El 3 multiplica a TODO el paréntesis.',
    stepByStepSolution: [
      'Aplicamos la distributiva: 3x + 6 = 15.',
      'Restamos 6 en ambos lados: 3x = 9.',
      'Dividimos entre 3: x = 3.',
    ],
  },
  {
    id: 'media-10',
    topic: 'proporcionalidad',
    level: 'reto',
    title: 'La calificación que necesitas',
    contextBadge: 'Promedio y estadística',
    prompt:
      'Tus calificaciones del semestre son 6, 7, 8, 9 y 10. ¿Cuál es tu promedio (media aritmética)?',
    visualAid:
      'Imagina que juntas todas las calificaciones en una "bolsa" y repartes el total en partes iguales. Esa es la media.',
    expectedAnswer: 8,
    hints: [
      {
        id: 'h1',
        label: 'Pista 1: Suma todas las calificaciones',
        content: 'Suma: 6 + 7 + 8 + 9 + 10.',
      },
      {
        id: 'h2',
        label: 'Pista 2: Divide entre cuántas son',
        content:
          'Hay 5 calificaciones. Divide el total entre 5 para obtener el promedio.',
      },
    ],
    successMessage: '¡Correcto! (6 + 7 + 8 + 9 + 10) ÷ 5 = 40 ÷ 5 = 8.',
    commonMistakeHint:
      'No olvides dividir entre la CANTIDAD de calificaciones (5), no entre la calificación más alta.',
    stepByStepSolution: [
      'Sumamos: 6 + 7 + 8 + 9 + 10 = 40.',
      'Dividimos entre 5 (total de calificaciones): 40 / 5 = 8.',
    ],
  },
];