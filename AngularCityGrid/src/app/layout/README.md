# Arquitectura: Carpeta `layout`

Esta carpeta contiene los elementos estructurales que definen el diseño ("cascarón") de la interfaz de usuario. Al estar separados de las vistas de negocio, nos permite alternar o cambiar la estructura global sin tocar el código de las pantallas funcionales.

## Estructura de Subcarpetas y Componentes

- **`layout-principal/`**: El componente base maestro (`LayoutPrincipalComponent`). Define la rejilla visual donde a la izquierda se ubica el menú lateral (`app-sidebar`) y a la derecha la barra superior (`app-header`) y la sección principal con un scroll y un elemento `<router-outlet>` donde se inyectan las páginas de las características (`features`).
- **`sidebar/`**: El menú lateral oscuro (`SidebarComponent`). Contiene los enlaces a cada sección del sistema, con badges numéricos dinámicos de notificaciones y la sección de perfil de usuario actual en la parte inferior.
- **`header/`**: La barra superior (`HeaderComponent`). Contiene el saludo al usuario, la fecha/hora de actualización general, el estado de conectividad ("Sistemas activos"), el icono de campana de notificaciones y el botón de usuario.

## Reglas Importantes
1. **Enrutamiento**: Toda navegación debe hacerse mediante directivas de Angular `routerLink` para asegurar una experiencia Single Page Application (SPA).
2. **Desacoplamiento**: El layout se comunica con los servicios de `core` para mostrar estados globales (ej. número de alertas activas totales o datos del usuario autenticado).
