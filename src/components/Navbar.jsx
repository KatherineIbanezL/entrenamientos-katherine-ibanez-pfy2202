import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FitnessContext } from '../context/FitnessContext';

function Navbar() {
  const { miPlan } = useContext(FitnessContext);
  const location = useLocation();

  const linkClass = (path) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      location.pathname === path
        ? 'bg-indigo-950 text-white font-bold'
        : 'text-indigo-100 hover:bg-indigo-700 hover:text-white'
    }`;

  return (
    <nav className="bg-indigo-800 text-white shadow-md">
      <div className="max-w-5xl mx-auto px-4 py-3 flex flex-col sm:flex-row justify-between items-center gap-3">
        <Link to="/entrenamientos" className="text-xl font-extrabold tracking-tight flex items-center gap-2">
          FitTrack Pro
        </Link>

        <div className="flex items-center gap-2">
          <Link to="/entrenamientos" className={linkClass('/entrenamientos')}>
            Entrenamientos
          </Link>
          <Link to="/mi-plan" className={linkClass('/mi-plan')}>
            Mi Plan {miPlan.length > 0 && `(${miPlan.length})`}
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;