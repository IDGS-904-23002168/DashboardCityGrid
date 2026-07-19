import { Component, inject } from '@angular/core';
import { AlumbradoService } from '../../../../core/services/alumbrado.service';

@Component({
  selector: 'app-estado-alumbrado-widget',
  standalone: true,
  template: `
    <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between h-full transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      
      <!-- Encabezado del Card -->
      <div class="mb-4">
        <h2 class="text-sm font-bold text-gray-800">Estado del Alumbrado</h2>
      </div>

      <!-- Listado de Estados / Variables -->
      <div class="space-y-4 flex-1 flex flex-col justify-center">
        
        <!-- Alumbrado general -->
        <div class="flex justify-between items-center text-xs pb-2 border-b border-gray-50">
          <span class="text-gray-400 font-semibold">Alumbrado</span>
          <span class="font-bold"
                [class.text-emerald-500]="alumbrado().encendido"
                [class.text-red-500]="!alumbrado().encendido">
            {{ alumbrado().encendido ? 'Encendido' : 'Apagado' }}
          </span>
        </div>

        <!-- Sensor LDR (Luz ambiental) -->
        <div class="flex justify-between items-center text-xs pb-2 border-b border-gray-50">
          <span class="text-gray-400 font-semibold">Nivel LDR</span>
          <span class="font-bold text-amber-600">
            {{ alumbrado().nivelLDR }}
          </span>
        </div>

        <!-- Modo de Operación -->
        <div class="flex justify-between items-center text-xs">
          <span class="text-gray-400 font-semibold">Modo</span>
          <span class="font-bold text-blue-600">
            {{ alumbrado().modo }}
          </span>
        </div>

      </div>

    </div>
  `
})
export class EstadoAlumbradoWidgetComponent {
  private readonly alumbradoService = inject(AlumbradoService);

  public readonly alumbrado = this.alumbradoService.estadoAlumbrado;
}
