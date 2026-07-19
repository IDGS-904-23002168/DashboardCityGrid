# Arquitectura: Carpeta `features`

Esta carpeta contiene los diferentes módulos o áreas funcionales de negocio de la aplicación. Cada característica está encapsulada dentro de su propio subdirectorio para facilitar el mantenimiento y escalabilidad del sistema.

## Estructura de una Feature (ej. `features/dashboard`)

Dentro de cada carpeta de característica se sigue la siguiente estructura local:
- **`pages/`**: Componentes que actúan como "pantallas completas" o páginas ruteables (ej. `DashboardPrincipalComponent`). Son los puntos de entrada para el router.
- **`components/`**: Subcomponentes específicos que solo tienen sentido dentro de esta funcionalidad (ej. `ResumenResiduosComponent`, `NivelAguaWidgetComponent`). No deben ser reutilizados fuera de esta feature.
- **`services/`**: (Opcional) Servicios locales que manejan estado de vista exclusivo para esta feature (ej. un service que controle un formulario complejo de edición). Si el servicio debe compartir datos con otras pantallas, debe crearse en `core/services`.

## Reglas Importantes
1. **Encapsulamiento**: Las características no deben importar componentes internos de otras características de forma directa. La comunicación o el uso compartido de información debe fluir a través de los servicios singleton de `core`.
2. **Independencia de Enrutamiento**: El enrutamiento debe estar preparado para poder cargar estas páginas de manera perezosa (Lazy Loading) si el sistema crece significativamente en el futuro.
