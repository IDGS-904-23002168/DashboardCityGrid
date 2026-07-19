import { Component, inject } from '@angular/core';
import { AguaService } from '../../../../core/services/agua.service';
import { GraficoCircularComponent } from '../../../../shared/components/grafico-circular/grafico-circular.component';

@Component({
  selector: 'app-nivel-agua-widget',
  standalone: true,
  imports: [GraficoCircularComponent],
  template: `
    <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between h-full transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      
      <!-- Encabezado del Card -->
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-sm font-bold text-gray-800">Nivel General de Agua</h2>
        <button class="text-gray-400 hover:text-gray-600 p-1.5 hover:bg-gray-50 rounded-lg transition-all duration-200">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
          </svg>
        </button>
      </div>

      <!-- Contenido en Fila (Gráfico + Indicadores) -->
      <div class="flex items-center justify-around gap-4 flex-1">
        
        <!-- Componente de dona circular SVG -->
        <app-grafico-circular 
          [porcentaje]="tanque().porcentajeNivel"
          etiqueta="Tanque">
        </app-grafico-circular>

        <!-- Listado de Estados / Variables -->
        <div class="space-y-3 flex-1 max-w-[140px]">
          
          <!-- Nivel Tanque -->
          <div class="flex justify-between items-center text-xs">
            <span class="text-gray-400 font-semibold">Nivel tanque</span>
            <span class="font-bold text-gray-800">{{ tanque().porcentajeNivel }}%</span>
          </div>

          <!-- Sistema Riego -->
          <div class="flex justify-between items-center text-xs">
            <span class="text-gray-400 font-semibold">Sistema riego</span>
            <span class="font-bold"
                  [class.text-emerald-500]="tanque().sistemaRiego === 'Activo'"
                  [class.text-gray-400]="tanque().sistemaRiego === 'Inactivo'">
              {{ tanque().sistemaRiego }}
            </span>
          </div>

          <!-- Bomba -->
          <div class="flex justify-between items-center text-xs">
            <span class="text-gray-400 font-semibold">Bomba</span>
            <span class="font-bold text-amber-500">
              {{ tanque().bombaAgua }}
            </span>
          </div>

        </div>

      </div>

    </div>
  `
})
export class NivelAguaWidgetComponent {
  private readonly aguaService = inject(AguaService);

  public readonly tanque = this.aguaService.estadoTanque;
}
