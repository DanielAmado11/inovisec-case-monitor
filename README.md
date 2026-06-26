# Prueba Técnica -- Desarrollador Backend

## Descripción

Este proyecto corresponde a una maqueta interactiva desarrollada como
parte de la prueba técnica para el cargo de Desarrollador Backend.

La aplicación simula una plataforma de monitoreo de casos
georreferenciados e incluye:

- Pantalla de autenticación (Login).
- Vista principal con un mapa interactivo.
- Panel lateral con la información del caso seleccionado.
- Simulación de autenticación y consumo de servicios mediante una capa
  desacoplada de servicios.

Aunque la aplicación no implementa un backend real, la estructura fue
diseñada para facilitar la integración futura con una API REST sin
modificar los componentes de la interfaz.

---

# Tecnologías utilizadas

- React
- Javascript
- Vite
- React Router DOM
- React Leaflet
- Leaflet
- CSS
- Git

# Arquitectura del proyecto

```text
src/
├── assets/
├── components/
│   ├── LoginForm/
│   ├── Map/
│
├── pages/
├── services/
├── data/
├── App.tsx
└── main.tsx
```

La aplicación sigue una arquitectura basada en componentes y una capa de
servicios desacoplada, facilitando el reemplazo de los servicios
simulados por una API REST.

# Ejecución del proyecto

## Requisitos

- Node.js 20+
- npm

## Instalación

```bash
git clone <repositorio>
cd <repositorio>
npm install
```

## Ejecutar

```bash
npm run dev
```

Aplicación disponible en:

    http://localhost:5173

## Usuario de prueba

Usuario:

    admin

Contraseña:

    password

# Decisiones de diseño

- React + Javascript
- Arquitectura basada en componentes reutilizables.
- Servicios (`authService` y `caseService`) desacoplados para simular
  una API.
- Leaflet como librería ligera y de código abierto para el mapa.
- Estado local de React, suficiente para el alcance de la maqueta.

# 4.1 Escalabilidad y Arquitectura

## 1. Cambios para soportar miles de usuarios

Implementaría una arquitectura basada en microservicios con API Gateway, para el manejo de usuarios, informacion sencible, y demas datos que pueda ser necesarios, implementaria una solucion un poco mas robusta para la seguridad en el front con middlewares de seguridad y un servicio de websocket para concer el estado del usuario en tiempo real, desplegaría en azure como una web app serive, que proporcione la capacidad de despliegue contunuo ci/cd.

## 2. Estructura del frontend y backend

Frontend: - React. - Componentes reutilizables. - Servicios
desacoplados. - Lazy Loading. - Rutas protegidas, local starage.

Backend: - API REST. - Arquitectura en capas (Controller, Service,
Repository). - Separación por dominios: autenticación, usuarios, casos. seguridad con jwt.

## 3. Optimización del mapa

- Marker Clustering.
- Consultas geográficas por región visible.
- Caché.
- Lazy Loading.
- Actualizaciones en tiempo real mediante WebSockets.
- algoritmo de importancia para gestion y muestreo de puntos relevantes

# 4.2 Gestión Técnica

## 4. Organización del equipo

Trabajaría con Scrum, sprints de dos semanas, planificación, dailies,
revisiones de sprint y retrospectivas. El código sería gestionado
mediante Pull Requests con revisión obligatoria.

## 5. Calidad del código

- ESLint.
- Prettier.
- Conventional Commits.
- Code Review.
- Pruebas unitarias.
- CI/CD.

# 4.3 Toma de decisiones

## 6. Google Maps vs Leaflet

Evaluaría costos, licenciamiento, rendimiento, funcionalidades,
facilidad de integración y soporte. Para esta solución seleccioné
Leaflet por ser gratuito, ligero y suficiente para los requerimientos.

## 7. Nuevos requerimientos

Analizaría el impacto técnico y funcional, priorizaría junto con el
cliente y, si el alcance compromete la fecha de entrega, propondría
mover funcionalidades de menor prioridad a una siguiente iteración.

# 4.4 Visión de Producto

## 8. Mejoras

- JWT.
- Roles y permisos.
- WebSockets.
- Notificaciones.
- Auditoría.
- Reportes.
- Dashboard con métricas.
- Filtros geográficos.
- Integración con almacenamiento de imágenes.
- Pruebas automatizadas.
- CI/CD.
