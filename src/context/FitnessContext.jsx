import React, { createContext, useState } from 'react';

export const FitnessContext = createContext();

export const FitnessProvider = ({ children }) => {
  const [miPlan, setMiPlan] = useState([]);

  const agregarAlPlan = (entrenamiento) => {
    setMiPlan((prev) => {
      const existe = prev.find((item) => item.id === entrenamiento.id);
      if (existe) return prev;
      return [...prev, { ...entrenamiento, completado: false }];
    });
  };

  const alternarCompletado = (id) => {
    setMiPlan((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completado: !item.completado } : item
      )
    );
  };

  const eliminarDelPlan = (id) => {
    setMiPlan((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <FitnessContext.Provider
      value={{ miPlan, agregarAlPlan, alternarCompletado, eliminarDelPlan }}
    >
      {children}
    </FitnessContext.Provider>
  );
};