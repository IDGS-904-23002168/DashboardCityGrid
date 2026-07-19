import { Component, inject } from '@angular/core';
import { ResiduosService } from '../../../../core/services/residuos.service';

@Component({
  selector: 'app-resumen-residuos',
  standalone: true,
  template: `
    <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col h-full transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      
      <!-- Encabezado del Card -->
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-base font-bold text-gray-800">Resumen de Residuos</h2>
        <button class="flex items-center gap-1.5 text-xs font-semibold text-teal-principal hover:text-teal-principal/80 hover:bg-teal-50 px-3 py-1.5 rounded-lg border border-teal-principal/15 transition-all duration-200">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
          </svg>
          Exportar
        </button>
      </div>

      <!-- Listado de Contenedores -->
      <div class="space-y-6 flex-1 flex flex-col justify-center">
        @for (contenedor of contenedores(); track contenedor.id) {
          <div class="space-y-2 transition-all duration-200 hover:bg-gray-50/30 rounded-lg -mx-2 px-2 py-1">
            <!-- Info Superior del Item -->
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <!-- Círculo de Color del Tipo -->
                <span class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white" 
                      [class.bg-emerald-500]="contenedor.tipo === 'Orgánico'"
                      [class.bg-amber-500]="contenedor.tipo === 'Inorgánico'"
                      [class.bg-red-500]="contenedor.tipo === 'Plástico'">
                  {{ contenedor.tipo.charAt(0) }}
                </span>
                <span class="text-sm font-semibold text-gray-800">{{ contenedor.tipo }}</span>
                <span class="text-xs text-gray-400 font-mono">{{ contenedor.identificador }}</span>
              </div>
              
              <!-- Badges de Estado -->
              <div>
                <span class="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase"
                      [class.bg-emerald-50]="contenedor.estado === 'Vacío'"
                      [class.text-emerald-600]="contenedor.estado === 'Vacío'"
                      [class.bg-amber-50]="contenedor.estado === 'Medio'"
                      [class.text-amber-600]="contenedor.estado === 'Medio'"
                      [class.bg-red-50]="contenedor.estado === 'Lleno' || contenedor.estado === 'Crítico'"
                      [class.text-red-600]="contenedor.estado === 'Lleno' || contenedor.estado === 'Crítico'">
                  {{ contenedor.estado }}
                </span>
              </div>
            </div>

            <!-- Barra de Progreso y Litros -->
            <div class="flex items-center gap-4">
              <div class="text-xs font-bold text-gray-700 w-8">{{ contenedor.porcentaje }}%</div>
              <div class="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                <div class="h-full rounded-full transition-all duration-1000"
                     [class.bg-emerald-500]="contenedor.estado === 'Vacío'"
                     [class.bg-amber-500]="contenedor.estado === 'Medio'"
                     [class.bg-red-500]="contenedor.estado === 'Lleno'"
                     [class.bg-red-600]="contenedor.estado === 'Crítico'"
                     [class.animate-pulse]="contenedor.estado === 'Crítico'"
                     [style.width.%]="contenedor.porcentaje"></div>
              </div>
              <div class="text-[10px] font-semibold text-gray-400 font-mono w-20 text-right">
                {{ contenedor.nivelL }}/{{ contenedor.capacidadL }} L
              </div>
            </div>

            <!-- Banner Alerta Especial para Contenedor al 90% o más -->
            @if (contenedor.porcentaje >= 90) {
              <div class="mt-2 bg-red-50/70 border border-red-100 rounded-lg p-2.5 flex items-start gap-2 animate-pulse">
                <svg class="w-4 h-4 text-red-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                </svg>
                <p class="text-[11px] font-bold text-red-700 leading-tight">
                  Contenedor al {{ contenedor.porcentaje }}% — Se requiere recolección inmediata
                </p>
              </div>
            }
          </div>
        }
      </div>

    </div>
  `
})
export class ResumenResiduosComponent {
  private readonly residuosService = inject(ResiduosService);

  public readonly contenedores = this.residuosService.contenedores;
}
