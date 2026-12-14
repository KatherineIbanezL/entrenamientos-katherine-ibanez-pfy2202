# FitHit - Seguimiento de Entrenamientos

Aplicación web desarrollada con **React 18**, **Vite** y **Tailwind CSS** para el registro y seguimiento de planes de entrenamiento físico. El proyecto implementa simulación de servicios backend mediante **Mock Service Worker (MSW)** para peticiones **REST** y **GraphQL**, análisis estático de código con **ESLint**, pruebas unitarias y de integración con **Jest** y **React Testing Library**, y pruebas End-to-End (E2E) automatizadas con **Cypress**.

---

## Funcionalidades Principales

* **Exploración de Rutinas (API REST Mock):** Listado de entrenamientos disponibles (`GET /api/entrenamientos`) con filtrado dinámico por categoría (`Fuerza`, `Cardio`, `Flexibilidad`), duración y descripción.
* **Detalle de Sesión (API GraphQL Mock):** Consulta individual mediante GraphQL (`ObtenerDetalleEntrenamiento`) que despliega los ejercicios específicos de la rutina, series, repeticiones y gasto calórico estimado por ejercicio y total.
* **Gestión de Plan Semanal (`Mi Plan`):** Registro de rutinas en el plan personal del usuario mediante `FitnessContext`, permitiendo marcar sesiones como completadas, acumular el total de calorías quemadas y eliminar entrenamientos del plan.

---

## Estructura del Proyecto

```text
entrenamientos-katherine-ibanez-pfy2202/
├── cypress/
│   └── e2e/
│       └── entrenamientos.cy.js       # 4 flujos de pruebas End-to-End con Cypress
├── public/
│   ├── capturas/                      # Capturas de pantalla de evidencia
│   ├── images/                        # Imágenes de las rutinas de entrenamiento
│   └── mockServiceWorker.js           # Service Worker de MSW para el navegador
├── src/
│   ├── components/
│   │   └── Navbar.jsx                 # Navegación principal con contador de rutinas en el plan
│   ├── context/
│   │   └── FitnessContext.jsx         # Estado global del plan de entrenamiento
│   ├── data/
│   │   └── fitnessData.js             # Datos base de entrenamientos, ejercicios y calorías
│   ├── mocks/
│   │   ├── browser.js                 # Configuración de MSW en navegador
│   │   ├── handlers.js                # Handlers REST (/api/entrenamientos) y GraphQL (/graphql)
│   │   └── server.js                  # Servidor MSW para entorno de pruebas Jest
│   ├── pages/
│   │   ├── ExplorarEntrenamientos.jsx # Vista principal con filtro por categoría (REST)
│   │   ├── DetalleEntrenamiento.jsx   # Ficha detallada de ejercicios y calorías (GraphQL)
│   │   └── MiPlan.jsx                 # Seguimiento de rutinas y calorías quemadas
│   ├── tests/
│   │   ├── DetalleEntrenamiento.test.jsx
│   │   ├── ExplorarEntrenamientos.test.jsx
│   │   └── MiPlan.test.jsx
│   ├── utils/
│   │   └── getBaseUrl.js              # Utilidad de ruta base para activos estáticos
│   ├── App.jsx                        # Configuración de rutas
│   ├── main.jsx                       # Inicialización de MSW y montaje de la aplicación
│   └── setupTests.js                  # Configuración global de Jest, RTL y MSW
├── .eslintrc.cjs                      # Reglas de Linting (ESLint)
├── babel.config.cjs                   # Configuración de Babel para Jest
├── cypress.config.js                  # Configuración de Cypress E2E
├── jest.config.cjs                    # Configuración de Jest y umbrales de cobertura (≥70%)
└── package.json
```

---

## Instalación y Ejecución Local

1. **Clonar el repositorio e instalar dependencias:**
   ```bash
   git clone https://github.com/KatherineIbanezL/entrenamientos-katherine-ibanez-pfy2202.git
   cd entrenamientos-katherine-ibanez-pfy2202
   npm install
   ```

2. **Iniciar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```
   Abrir en el navegador la URL indicada por Vite (`http://localhost:5173`).

---

## Calidad de Código y Pruebas Automatizadas

### 1. Análisis Estático con ESLint
Verifica el cumplimiento de estándares de código y buenas prácticas en `src/`:
```bash
npm run lint
```

### 2. Pruebas Unitarias y Cobertura (Jest + React Testing Library + MSW)
Ejecuta las pruebas unitarias y de integración verificando una cobertura superior al **70%** en sentencias, funciones y líneas (alcanzando **>95%** global):
```bash
npm test
```

| Métrica | Mínimo Requerido | Resultado Obtenido |
| :--- | :---: | :---: |
| **Sentencias (Stmts)** | 70% | **95.55%** |
| **Funciones (Funcs)** | 70% | **97.22%** |
| **Líneas (Lines)** | 70% | **97.46%** |

### 3. Pruebas End-to-End (Cypress)
Con el servidor local activo (`npm run dev`), ejecuta los 4 escenarios E2E en otra terminal:
```bash
# Ejecución en consola
npm run cy:run

# O ejecución en interfaz visual
npm run cy:open
```

---

## Evidencias de Funcionamiento y Pruebas

### 1. Listado de Entrenamientos y Filtro por Categoría (API REST)
<img src="public/capturas/vista_principal_filtro.png" alt="Explorar Entrenamientos" width="750" />

### 2. Detalle de Ejercicios y Calorías (API GraphQL)
<img src="public/capturas/detalle_entrenamiento.png" alt="Detalle Entrenamiento GraphQL" width="750" />

### 3. Seguimiento en Mi Plan
<img src="public/capturas/seguimiento_miplan.png" alt="Mi Plan de Entrenamiento" width="750" />

### 4. Ejecución de ESLint (`npm run lint`)
<img src="public/capturas/ESLint.png" alt="Resultado ESLint" width="750" />

### 5. Pruebas Unitarias y Cobertura con Jest (`npm test`)
<img src="public/capturas/Jest.png" alt="Cobertura Jest" width="750" />

### 6. Pruebas End-to-End con Cypress (`entrenamientos.cy.js`)
<img src="public/capturas/e2e.png" alt="Pruebas E2E Cypress" width="750" />