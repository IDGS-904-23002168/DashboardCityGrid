import { Component, input, computed } from '@angular/core';

@Component({
  selector: 'app-grafico-circular',
  standalone: true,
  template: `
    <div class="relative flex items-center justify-center w-24 h-24">
      <!-- SVG del Gráfico de Dona -->
      <svg class="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
        <!-- Círculo de Fondo (Track) -->
        <circle
          cx="50"
          cy="50"
          r="40"
          stroke="#f1f5f9"
          stroke-width="10"
          fill="transparent"
        />
        
        <!-- Círculo de Progreso -->
        <circle
          cx="50"
          cy="50"
          r="40"
          [attr.stroke]="colorStroke()"
          stroke-width="10"
          fill="transparent"
          [attr.stroke-dasharray]="circunferencia"
          [attr.stroke-dashoffset]="strokeOffset()"
          stroke-linecap="round"
          class="transition-all duration-1000 ease-out"
        />
      </svg>
      
      <!-- Textos dentro del Donut (Centrados) -->
      <div class="absolute flex flex-col items-center justify-center text-center">
        <span class="text-lg font-bold text-gray-800 leading-none">
          {{ porcentaje() }}%
        </span>
        <span class="text-[9px] font-semibold text-gray-400 uppercase tracking-wider mt-0.5">
          {{ etiqueta() }}
        </span>
      </div>
    </div>
  `
})
export class GraficoCircularComponent {
  // Inputs basados en señales (Angular 22+)
  public readonly porcentaje = input<number>(0);
  public readonly etiqueta = input<string>('Tanque');
  
  // Constantes matemáticas del SVG
  protected readonly circunferencia = 251.3; // 2 * pi * r (donde r = 40)

  // Desplazamiento dinámico basado en el porcentaje
  protected readonly strokeOffset = computed(() => {
    const p = Math.max(0, Math.min(100, this.porcentaje()));
    return this.circunferencia - (p / 100) * this.circunferencia;
  });

  // Color de la barra de progreso según el porcentaje
  protected readonly colorStroke = computed(() => {
    const p = this.porcentaje();
    if (p <= 20) return '#ef4444'; // Rojo (Crítico)
    if (p <= 50) return '#f59e0b'; // Naranja (Bajo/Medio)
    return '#3b82f6'; // Azul (Normal/Lleno) - el color del dashboard
  });
}
