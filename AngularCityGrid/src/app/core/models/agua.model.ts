export interface EstadoTanqueAgua {
  porcentajeNivel: number; // ej. 78
  estadoNivel: 'Nivel normal' | 'Bajo' | 'Crítico' | 'Lleno';
  sistemaRiego: 'Activo' | 'Inactivo';
  bombaAgua: 'ON' | 'OFF';
}
