import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { FitnessProvider } from '../context/FitnessContext';
import DetalleEntrenamiento from '../pages/DetalleEntrenamiento';

describe('DetalleEntrenamiento Component', () => {
  it('consulta la API GraphQL mock y muestra los ejercicios y calorías', async () => {
    render(
      <FitnessProvider>
        <MemoryRouter initialEntries={['/entrenamiento/1']}>
          <Routes>
            <Route path="/entrenamiento/:id" element={<DetalleEntrenamiento />} />
          </Routes>
        </MemoryRouter>
      </FitnessProvider>
    );

    await waitFor(() => {
      expect(screen.getByText('Full Body Fuerza Inicial')).toBeInTheDocument();
      expect(screen.getByText('Sentadilla Goblet')).toBeInTheDocument();
      expect(screen.getByText(/320 kcal/i)).toBeInTheDocument();
    });

    fireEvent.click(screen.getByTestId('btn-agregar-plan'));
    expect(screen.getByText(/Rutina agregada/i)).toBeInTheDocument();
  });

  it('muestra mensaje de error si el entrenamiento no existe en GraphQL', async () => {
    render(
      <FitnessProvider>
        <MemoryRouter initialEntries={['/entrenamiento/999']}>
          <Routes>
            <Route path="/entrenamiento/:id" element={<DetalleEntrenamiento />} />
          </Routes>
        </MemoryRouter>
      </FitnessProvider>
    );

    await waitFor(() => {
      expect(screen.getByText(/Entrenamiento no encontrado/i)).toBeInTheDocument();
    });
  });
});