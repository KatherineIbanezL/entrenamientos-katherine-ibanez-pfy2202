describe('Flujos E2E - FitTrack Pro (Seguimiento de Entrenamientos)', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('Prueba 1: Carga la lista inicial de entrenamientos desde la API REST', () => {
    cy.contains('Planes de Entrenamiento').should('be.visible');
    cy.contains('Full Body Fuerza Inicial').should('be.visible');
    cy.contains('Cardio HIIT Quema Grasa').should('be.visible');
    cy.contains('Movilidad y Core Activo').should('be.visible');
  });

  it('Prueba 2: Filtra los entrenamientos por categoría correctamente', () => {
    cy.contains('button', 'Cardio').click();
    cy.contains('Cardio HIIT Quema Grasa').should('be.visible');
    cy.contains('Full Body Fuerza Inicial').should('not.exist');

    cy.contains('button', 'Todos').click();
    cy.contains('Full Body Fuerza Inicial').should('be.visible');
  });

  it('Prueba 3: Consulta el detalle de ejercicios vía GraphQL y registra la rutina en Mi Plan', () => {
    cy.get('[data-testid="ver-detalle-1"]').click();
    cy.contains('Ejercicios de la Sesión').should('be.visible');
    cy.contains('Sentadilla Goblet').should('be.visible');
    cy.contains('320 kcal').should('be.visible');

    cy.get('[data-testid="btn-agregar-plan"]').click();
    cy.contains('Rutina agregada').should('be.visible');
  });

  it('Prueba 4: Completa una sesión en Mi Plan, suma calorías quemadas y la elimina', () => {
    cy.get('[data-testid="ver-detalle-2"]').click();
    cy.get('[data-testid="btn-agregar-plan"]').click();
    cy.contains('Ver Mi Plan').click();

    cy.contains('Cardio HIIT Quema Grasa').should('be.visible');
    cy.get('[data-testid="total-calorias"]').should('contain', '0 kcal');

    cy.get('[data-testid="completar-2"]').click();
    cy.get('[data-testid="total-calorias"]').should('contain', '410 kcal');

    cy.get('[data-testid="eliminar-2"]').click();
    cy.contains('No tienes rutinas registradas en tu plan todavía').should('be.visible');
  });
});