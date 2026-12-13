import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { FitnessContext } from '../context/FitnessContext';

function MiPlan() {
  const { miPlan, alternarCompletado, eliminarDelPlan } = useContext(FitnessContext);

  const caloriasQuemadas = miPlan
    .filter((item) => item.completado)
    .reduce((total, item) => total + (item.caloriasTotales || 0), 0);

  return (
    <div className="max-w-4xl mx-auto bg-white p-6 sm:p-8 border border-gray-200 rounded-lg shadow-md mt-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-indigo-900">Mi Plan de Entrenamiento</h2>
          <p className="text-gray-600 text-sm">
            Marca tus sesiones completadas para registrar tu gasto calórico acumulado.
          </p>
        </div>
        <div className="bg-emerald-50 border border-emerald-200 px-4 py-2 rounded-lg text-center">
          <span className="text-xs font-semibold text-emerald-800 block">Calorías Quemadas</span>
          <span className="text-xl font-extrabold text-emerald-600" data-testid="total-calorias">
            {caloriasQuemadas} kcal
          </span>
        </div>
      </div>

      {miPlan.length === 0 ? (
        <div className="text-center py-10 bg-gray-50 rounded-lg border border-dashed border-gray-300">
          <p className="text-gray-500 mb-4">No tienes rutinas registradas en tu plan todavía.</p>
          <Link
            to="/entrenamientos"
            className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-5 rounded-lg text-sm"
          >
            Explorar Entrenamientos
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {miPlan.map((item) => (
            <div
              key={item.id}
              className={`p-4 border rounded-lg flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition-colors ${
                item.completado ? 'bg-emerald-50 border-emerald-200' : 'bg-gray-50 border-gray-200'
              }`}
            >
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="bg-indigo-100 text-indigo-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
                    {item.categoria}
                  </span>
                  <h3 className={`font-bold text-gray-900 ${item.completado ? 'line-through text-gray-500' : ''}`}>
                    {item.titulo}
                  </h3>
                </div>
                <p className="text-xs text-gray-600">
                  Duración: {item.duracion} • Estimado: {item.caloriasTotales} kcal
                </p>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                <button
                  onClick={() => alternarCompletado(item.id)}
                  data-testid={`completar-${item.id}`}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                    item.completado
                      ? 'bg-amber-500 hover:bg-amber-600 text-white'
                      : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  }`}
                >
                  {item.completado ? 'Desmarcar' : 'Completar Sesión'}
                </button>
                <button
                  onClick={() => eliminarDelPlan(item.id)}
                  data-testid={`eliminar-${item.id}`}
                  className="text-red-500 hover:text-red-700 text-xs font-semibold underline"
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MiPlan;