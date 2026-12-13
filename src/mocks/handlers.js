import { http, HttpResponse } from 'msw';
import { graphql } from 'msw/graphql';
import { entrenamientosIniciales } from '../data/fitnessData.js';

const apiGraphQL = graphql.link('/graphql');

export const handlers = [
  // API REST Mock: Lista general de entrenamientos
  http.get('/api/entrenamientos', () => {
    const resumen = entrenamientosIniciales.map(({ ejercicios, caloriasTotales, ...resto }) => resto);
    return HttpResponse.json(resumen);
  }),

  // API GraphQL Mock: Detalle con ejercicios, repeticiones y calorías
  apiGraphQL.query('ObtenerDetalleEntrenamiento', ({ variables }) => {
    const idBuscado = Number(variables.id);
    const entrenamiento = entrenamientosIniciales.find((e) => e.id === idBuscado);

    return HttpResponse.json({
      data: {
        entrenamiento: entrenamiento || null,
      },
    });
  }),
];