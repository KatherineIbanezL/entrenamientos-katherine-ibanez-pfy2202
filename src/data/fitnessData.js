export const entrenamientosIniciales = [
  {
    id: 1,
    titulo: 'Full Body Fuerza Inicial',
    categoria: 'Fuerza',
    duracion: '45 min',
    nivel: 'Principiante',
    descripcion: 'Rutina de adaptación anatómica enfocada en técnica postural y tonificación general.',
    imagen: 'images/fuerza.webp',
    caloriasTotales: 320,
    ejercicios: [
      { id: 'E1', nombre: 'Sentadilla Goblet', series: 3, repeticiones: '12 reps', calorias: 110 },
      { id: 'E2', nombre: 'Press de Pecho con Mancuernas', series: 3, repeticiones: '10 reps', calorias: 95 },
      { id: 'E3', nombre: 'Remo Unilateral', series: 3, repeticiones: '12 reps por lado', calorias: 115 }
    ]
  },
  {
    id: 2,
    titulo: 'Cardio HIIT Quema Grasa',
    categoria: 'Cardio',
    duracion: '30 min',
    nivel: 'Intermedio',
    descripcion: 'Intervalos de alta intensidad para mejorar la capacidad aeróbica y resistencia.',
    imagen: 'images/cardio.webp',
    caloriasTotales: 410,
    ejercicios: [
      { id: 'E4', nombre: 'Jumping Jacks', series: 4, repeticiones: '45 seg', calorias: 130 },
      { id: 'E5', nombre: 'Mountain Climbers', series: 4, repeticiones: '40 seg', calorias: 145 },
      { id: 'E6', nombre: 'Burpees', series: 4, repeticiones: '12 reps', calorias: 135 }
    ]
  },
  {
    id: 3,
    titulo: 'Movilidad y Core Activo',
    categoria: 'Flexibilidad',
    duracion: '35 min',
    nivel: 'Todos los niveles',
    descripcion: 'Secuencia de control abdominal, estabilidad lumbar y estiramiento profundo.',
    imagen: 'images/yoga.webp',
    caloriasTotales: 190,
    ejercicios: [
      { id: 'E7', nombre: 'Plancha Isométrica', series: 3, repeticiones: '45 seg', calorias: 70 },
      { id: 'E8', nombre: 'Bird-Dog', series: 3, repeticiones: '10 reps por lado', calorias: 60 },
      { id: 'E9', nombre: 'Estiramiento Gato-Vaca', series: 3, repeticiones: '12 reps', calorias: 60 }
    ]
  }
];