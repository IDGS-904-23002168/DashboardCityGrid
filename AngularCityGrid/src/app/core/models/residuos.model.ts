export interface ContenedorResiduos {
  id: string;
  tipo: 'Orgánico' | 'Inorgánico' | 'Plástico' | 'Papel' | 'Vidrio';
  identificador: string; // ej. 'C-01', 'C-02', 'C-03'
  capacidadL: number;    // ej. 1000
  nivelL: number;        // ej. 350
  porcentaje: number;    // ej. 35
  estado: 'Vacío' | 'Medio' | 'Lleno' | 'Crítico';
  colorClase: string;    // clases de color de tailwind para barras de progreso
}
