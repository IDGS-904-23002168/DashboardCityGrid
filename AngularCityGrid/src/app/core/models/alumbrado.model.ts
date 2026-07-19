export interface EstadoAlumbrado {
  encendido: boolean; // ej. true (Encendido) o false (Apagado)
  nivelLDR: 'Bajo' | 'Medio' | 'Alto';
  modo: 'Automático' | 'Manual';
}
