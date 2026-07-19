# Arquitectura: Carpeta `core`

Esta carpeta contiene todos los servicios, modelos, interceptores y guardias **singleton** de la aplicación, es decir, elementos que se instancian una sola vez para toda la aplicación y se comparten globalmente.

## Estructura de Subcarpetas

- **`services/`**: Contiene los servicios globales de negocio que realizan peticiones HTTP o simulan llamadas de datos (mocking) y mantienen el estado de la aplicación mediante señales (Signals).
  - *Cómo usar*: Inyecta los servicios usando la función `inject(NombreServicio)` en tus componentes.
  - *Ejemplo*: `const residuosService = inject(ResiduosService);`
- **`models/`**: Interfaces, tipos declarativos y enumeraciones de TypeScript en español que definen las estructuras de datos del dominio (ej. `Alerta`, `ContenedorResiduos`).
  - *Cómo usar*: Impórtalos como tipos para tipar variables y firmas de métodos.
- **`guards/`**: Servicios de seguridad para proteger rutas y gestionar permisos de acceso.
- **`interceptors/`**: Clases/funciones que interceptan peticiones HTTP salientes o respuestas entrantes para inyectar cabeceras o gestionar errores de forma centralizada.

## Reglas Importantes
1. **Instancia única**: Los servicios en esta carpeta deben estar decorados con `{ providedIn: 'root' }`.
2. **Sin componentes**: La carpeta `core` no debe contener componentes de interfaz de usuario.
3. **Independencia**: Los archivos de `core` no deben depender de elementos de la carpeta `features` ni de `layout` para evitar dependencias circulares.
