import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FitnessContext } from '../context/FitnessContext';

function DetalleEntrenamiento() {
  const { id } = useParams();
  const { agregarAlPlan } = useContext(FitnessContext);
  const [entrenamiento, setEntrenamiento] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [agregado, setAgregado] = useState(false);

  useEffect(() => {
    const cargarDetalle = async () => {
      try {
        setCargando(true);
        const res = await fetch('/graphql', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            query: `
              query ObtenerDetalleEntrenamiento($id: Int!) {
                entrenamiento(id: $id) {
                  id
                  titulo
                  categoria
                  duracion
                  nivel
                  descripcion
                  caloriasTotales
                  ejercicios {
                    id
                    nombre
                    series
                    repeticiones
                    calorias
                  }
                }
              }
            `,
            variables: { id: Number(id) },
          }),
        });
        const json = await res.json();
        setEntrenamiento(json.data.entrenamiento);
      } finally {
        setCargando(false);
      }
    };
    cargarDetalle();
  }, [id]);

  if (cargando) return <p className="text-center py-12 text-indigo-700">Cargando ejercicios...</p>;

  if (!entrenamiento) {
    return (
      <div className="max-w-lg mx-auto bg-white p-6 border rounded-lg text-center mt-10">
        <h2 className="text-xl font-bold text-red-600 mb-3">Entrenamiento no encontrado</h2>
        <Link to="/entrenamientos" className="text-indigo-600 underline">Volver al listado</Link>
      </div>
    );
  }

  const handleAgregar = () => {
    agregarAlPlan(entrenamiento);
    setAgregado(true);
  };

  return (
    <div className="max-w-4xl mx-auto bg-white p-6 sm:p-8 border border-gray-200 rounded-lg shadow-md mt-6">
      <Link to="/entrenamientos" className="text-sm text-gray-500 hover:text-indigo-600 mb-4 inline-block">
        ← Volver a Entrenamientos
      </Link>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-4 mb-6 gap-4">
        <div>
          <span className="bg-indigo-100 text-indigo-800 text-xs font-bold px-3 py-1 rounded-full">
            {entrenamiento.categoria} • {entrenamiento.nivel}
          </span>
          <h2 className="text-3xl font-extrabold text-gray-900 mt-2">{entrenamiento.titulo}</h2>
          <p className="text-sm text-gray-600 mt-1">{entrenamiento.descripcion}</p>
        </div>
        <div className="bg-amber-50 border border-amber-200 px-4 py-3 rounded-lg text-center">
          <span className="block text-xs text-amber-800 font-semibold">Gasto Calórico Estimado</span>
          <span className="text-2xl font-extrabold text-amber-600"> {entrenamiento.caloriasTotales} kcal</span>
          <span className="block text-xs text-gray-500">Duración: {entrenamiento.duracion}</span>
        </div>
      </div>

      <h3 className="text-lg font-bold text-gray-800 mb-4">Ejercicios de la Sesión</h3>
      <div className="space-y-3 mb-6">
        {entrenamiento.ejercicios.map((ej) => (
          <div key={ej.id} className="p-4 border rounded-lg bg-gray-50 flex justify-between items-center">
            <div>
              <h4 className="font-bold text-gray-900">{ej.nombre}</h4>
              <p className="text-xs text-gray-600">
                {ej.series} series × {ej.repeticiones}
              </p>
            </div>
            <span className="text-xs font-bold bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full">
              {ej.calorias} kcal
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={handleAgregar}
          data-testid="btn-agregar-plan"
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 px-6 rounded-lg text-sm transition-colors"
        >
          Registrar en Mi Plan
        </button>
        {agregado && (
          <span className="text-sm font-semibold text-emerald-600">
            ✓ Rutina agregada. <Link to="/mi-plan" className="underline">Ver Mi Plan</Link>
          </span>
        )}
      </div>
    </div>
  );
}

export default DetalleEntrenamiento;