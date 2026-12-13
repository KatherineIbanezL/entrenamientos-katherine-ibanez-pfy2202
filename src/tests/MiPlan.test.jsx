import React, { useContext } from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { FitnessProvider, FitnessContext } from '../context/FitnessContext';
import MiPlan from '../pages/MiPlan';
import Navbar from '../components/Navbar';

// Componente auxiliar para precargar una rutina en el contexto
function PruebaWrapper() {
  const { agregarAlPlan } = useContext(FitnessContext);
  const rutinaMock = {
    id: 1,
    titulo: 'Full Body Fuerza Inicial',
    categoria: 'Fuerza',
    duracion: '45 min',
    caloriasTotales: 320,
  };

  return (
    <div>
      <Navbar />
      <button onClick={() => agregarAlPlan(rutinaMock)}>Precargar Rutina</button>
      <MiPlan />
    </div>
  );
}

describe('MiPlan y FitnessContext', () => {
  it('muestra estado vacío inicialmente y permite agregar, completar y eliminar rutinas', () => {
    render(
      <FitnessProvider>
        <MemoryRouter initialEntries={['/mi-plan']}>
          <PruebaWrapper />
        </MemoryRouter>
      </FitnessProvider>
    );

    expect(screen.getByText(/No tienes rutinas registradas en tu plan todavía/i)).toBeInTheDocument();
    expect(screen.getByTestId('total-calorias')).toHaveTextContent('0 kcal');

    // Agregar rutina (y verificar que duplicarla no crea dos ítems)
    fireEvent.click(screen.getByText('Precargar Rutina'));
    fireEvent.click(screen.getByText('Precargar Rutina'));

    expect(screen.getByText('Full Body Fuerza Inicial')).toBeInTheDocument();
    expect(screen.getByText(/Mi Plan \(1\)/i)).toBeInTheDocument();

    // Completar sesión y verificar cálculo de calorías
    fireEvent.click(screen.getByTestId('completar-1'));
    expect(screen.getByTestId('total-calorias')).toHaveTextContent('320 kcal');
    expect(screen.getByText('Desmarcar')).toBeInTheDocument();

    // Eliminar del plan
    fireEvent.click(screen.getByTestId('eliminar-1'));
    expect(screen.getByText(/No tienes rutinas registradas en tu plan todavía/i)).toBeInTheDocument();
  });
});