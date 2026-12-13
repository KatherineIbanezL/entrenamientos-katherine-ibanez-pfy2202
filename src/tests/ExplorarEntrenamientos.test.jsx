import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import ExplorarEntrenamientos from '../pages/ExplorarEntrenamientos';

describe('ExplorarEntrenamientos Component', () => {
  it('lista los entrenamientos obtenidos desde la API REST mock', async () => {
    render(
      <MemoryRouter>
        <ExplorarEntrenamientos />
      </MemoryRouter>
    );

    expect(screen.getByText(/Cargando rutinas.../i)).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText('Full Body Fuerza Inicial')).toBeInTheDocument();
      expect(screen.getByText('Cardio HIIT Quema Grasa')).toBeInTheDocument();
      expect(screen.getByText('Movilidad y Core Activo')).toBeInTheDocument();
    });
  });

  it('filtra los entrenamientos al seleccionar una categoría', async () => {
    render(
      <MemoryRouter>
        <ExplorarEntrenamientos />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Full Body Fuerza Inicial')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: 'Cardio' }));

    expect(screen.getByText('Cardio HIIT Quema Grasa')).toBeInTheDocument();
    expect(screen.queryByText('Full Body Fuerza Inicial')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Todos' }));
    expect(screen.getByText('Full Body Fuerza Inicial')).toBeInTheDocument();
  });

  it('muestra mensaje de error cuando falla la API REST', async () => {
    server.use(
      http.get('/api/entrenamientos', () => {
        return new HttpResponse(null, { status: 500 });
      })
    );

    render(
      <MemoryRouter>
        <ExplorarEntrenamientos />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/No se pudieron cargar los entrenamientos/i)).toBeInTheDocument();
    });
  });
});