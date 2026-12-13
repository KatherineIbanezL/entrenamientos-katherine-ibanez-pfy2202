import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getBaseUrl } from '../utils/getBaseUrl';

function ExplorarEntrenamientos() {
  const [entrenamientos, setEntrenamientos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [filtroCategoria, setFiltroCategoria] = useState('');

  useEffect(() => {
    fetch('/api/entrenamientos')
      .then((res) => {
        if (!res.ok) throw new Error('No se pudieron cargar los entrenamientos');
        return res.json();
      })
      .then((data) => {
        setEntrenamientos(data);
        setCargando(false);
      })
      .catch((err) => {
        setError(err.message);
        setCargando(false);
      });
  }, []);

  const categorias = [...new Set(entrenamientos.map((e) => e.categoria))];
  const filtrados = filtroCategoria
    ? entrenamientos.filter((e) => e.categoria === filtroCategoria)
    : entrenamientos;

  const obtenerRutaImagen = (ruta) => {
    if (!ruta) return 'https://via.placeholder.com/400x250?text=Entrenamiento';
    if (ruta.startsWith('http')) return ruta;
    const rutaLimpia = ruta.replace(/^\/+/, '');
    const base = typeof window !== 'undefined' && window.location.hostname.includes('github.io')
        ? '/fitness-katherine-ibanez-pfy2202/'
        : getBaseUrl();
    return `${base}${rutaLimpia}`;
};

  if (cargando) return <p className="text-center py-12 text-indigo-700 font-semibold">Cargando rutinas...</p>;
  if (error) return <p className="text-center py-12 text-red-600 font-bold">{error}</p>;

  return (
    <div className="max-w-5xl mx-auto bg-white p-6 border border-gray-200 rounded-lg shadow-md mt-6">
      <h2 className="text-2xl font-bold text-indigo-900 mb-2">Planes de Entrenamiento</h2>
      <p className="text-gray-600 text-sm mb-4">
        Selecciona una rutina para ver los ejercicios detallados, repeticiones y calorías estimadas.
      </p>

      {/* Filtro por categoría */}
      <div className="flex border-b border-gray-200 mb-6 overflow-x-auto text-sm font-medium">
        <button
          onClick={() => setFiltroCategoria('')}
          className={`py-2 px-4 border-b-2 ${
            filtroCategoria === '' ? 'border-indigo-600 text-indigo-600 font-bold' : 'border-transparent text-gray-500'
          }`}
        >
          Todos
        </button>
        {categorias.map((cat) => (
          <button
            key={cat}
            onClick={() => setFiltroCategoria(cat)}
            className={`py-2 px-4 border-b-2 ${
              filtroCategoria === cat ? 'border-indigo-600 text-indigo-600 font-bold' : 'border-transparent text-gray-500'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Listado de tarjetas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filtrados.map((ent) => (
          <div key={ent.id} className="border border-gray-200 rounded-xl overflow-hidden bg-gray-50 flex flex-col">
            <img
            src={obtenerRutaImagen(ent.imagen)}
            alt={ent.titulo}
            className="w-full h-44 object-contain object-center bg-white p-2 border-b border-gray-100"
            onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://via.placeholder.com/400x250?text=Fitness';
            }}
            />
            <div className="p-4 flex-grow flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="bg-indigo-100 text-indigo-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
                    {ent.categoria}
                  </span>
                  <span className="text-xs font-semibold text-gray-600"> {ent.duracion}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">{ent.titulo}</h3>
                <p className="text-xs text-gray-600 mb-4">{ent.descripcion}</p>
              </div>
              <Link
                to={`/entrenamiento/${ent.id}`}
                data-testid={`ver-detalle-${ent.id}`}
                className="w-full text-center bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-lg text-sm transition-colors"
              >
                Ver Rutina
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ExplorarEntrenamientos;