import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { FitnessProvider } from './context/FitnessContext';

import Navbar from './components/Navbar';
import ExplorarEntrenamientos from './pages/ExplorarEntrenamientos';
import DetalleEntrenamiento from './pages/DetalleEntrenamiento';
import MiPlan from './pages/MiPlan';

function App() {
  return (
    <FitnessProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 flex flex-col">
          <Navbar />
          <main className="flex-grow p-2 sm:p-4 max-w-5xl w-full mx-auto">
            <Routes>
              <Route path="/" element={<Navigate to="/entrenamientos" replace />} />
              <Route path="/entrenamientos" element={<ExplorarEntrenamientos />} />
              <Route path="/entrenamiento/:id" element={<DetalleEntrenamiento />} />
              <Route path="/mi-plan" element={<MiPlan />} />
            </Routes>
          </main>
          <footer className="bg-gray-200 text-center py-4 text-sm text-gray-600 mt-auto">
            © 2026 FitHit - App de seguimiento de entrenamientos
          </footer>
        </div>
      </Router>
    </FitnessProvider>
  );
}

export default App;