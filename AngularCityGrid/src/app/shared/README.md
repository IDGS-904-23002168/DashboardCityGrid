# Arquitectura: Carpeta `shared`

Esta carpeta contiene componentes visuales, directivas y tuberías (pipes) reutilizables que son completamente genéricos y no tienen lógica de negocio ligada a una funcionalidad específica del dominio.

## Estructura de Subcarpetas

- **`components/`**: Elementos de UI puros (ej. botones estilizados, tarjetas contenedoras, gráficos abstractos como el de dona circular).
  - *Cómo usar*: Impórtalos en tus componentes standalone mediante el array de `imports`.
- **`pipes/`**: Filtros y formateadores de datos (ej. formato de fechas locales, conversión de unidades como litros a metros cúbicos, etc.).
  - *Cómo usar*: Úsalos en la plantilla HTML usando el caracter `|` (ej. `{{ valor | formatearLitros }}`).
- **`directives/`**: Comportamientos HTML personalizados (ej. una directiva para cambiar el color de fondo según un nivel de alerta).
  - *Cómo usar*: Aplícala como un atributo en un elemento HTML.

## Reglas Importantes
1. **Sin Estado Global**: Los componentes de `shared` no deben inyectar servicios de `core` que manejen lógica de negocio o estado del servidor. Toda la información debe entrar por `@Input` (o inputs basados en señales `input()`) y salir por `@Output` (o `output()`).
2. **Reusabilidad**: Si un componente solo sirve para el dashboard, debe crearse dentro de `features/dashboard/components`, no en `shared`.
