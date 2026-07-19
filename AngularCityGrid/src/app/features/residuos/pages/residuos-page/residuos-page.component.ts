import { Component, OnInit, inject, computed } from '@angular/core';
import { ResiduosService } from '../../../../core/services/residuos.service';

@Component({
  selector: 'app-residuos-page',
  standalone: true,
  template: `
    <div class="space-y-6">

      <div class="flex items-center">
        <span class="bg-teal-principal text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm">
          Módulo
        </span>
      </div>

      <!-- KPI CARDS -->
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">

        <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <div class="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center text-sm mb-3" style="color: #3b82c4;">🗑</div>
          <div class="text-xs font-semibold" style="color: #8b9a9c;">Total Contenedores</div>
          <div class="text-[24px] font-bold text-gray-800 mt-1.5 mb-1">{{ totales().total }}</div>
          <div class="text-[11px] font-bold text-blue-500">Monitoreados</div>
        </div>

        <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <div class="w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center text-sm mb-3" style="color: #e05c5c;">📦</div>
          <div class="text-xs font-semibold" style="color: #8b9a9c;">Llenos (&gt;85%)</div>
          <div class="text-[24px] font-bold text-gray-800 mt-1.5 mb-1">{{ totales().llenos }}</div>
          <div class="text-[11px] font-bold" style="color: #e05c5c;">Recolección urgente</div>
        </div>

        <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <div class="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center text-sm mb-3" style="color: #e0a13c;">📊</div>
          <div class="text-xs font-semibold" style="color: #8b9a9c;">Estado Medio</div>
          <div class="text-[24px] font-bold text-gray-800 mt-1.5 mb-1">{{ totales().medios }}</div>
          <div class="text-[11px] font-bold" style="color: #e0a13c;">Entre 30-84%</div>
        </div>

        <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <div class="w-9 h-9 rounded-lg bg-green-50 flex items-center justify-center text-sm mb-3" style="color: #2fa88a;">✅</div>
          <div class="text-xs font-semibold" style="color: #8b9a9c;">Vacíos (&lt;30%)</div>
          <div class="text-[24px] font-bold text-gray-800 mt-1.5 mb-1">{{ totales().vacios }}</div>
          <div class="text-[11px] font-bold" style="color: #2fa88a;">Nivel óptimo</div>
        </div>

      </div>

      <!-- CONTAINER CARDS -->
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">

        @for (c of contenedores(); track c.id) {
          <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">

            <div class="flex items-center justify-between mb-1">
              <div class="flex items-center gap-2.5">
                <div class="w-[26px] h-[26px] rounded-full flex items-center justify-center text-white text-[12px] font-bold shrink-0"
                     [class.bg-emerald-500]="c.tipo === 'Orgánico'"
                     [class.bg-amber-500]="c.tipo === 'Inorgánico'"
                     [class.bg-red-500]="c.tipo === 'Plástico'">
                  {{ c.tipo.charAt(0) }}
                </div>
                <div>
                  <div class="text-[14px] font-bold text-gray-800">Contenedor {{ c.tipo }}</div>
                  <div class="text-[11px]" style="color: #9aa5a5;">{{ c.identificador }}</div>
                </div>
              </div>
              <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full"
                    [class.bg-green-50]="c.estado === 'Vacío'"
                    [class.text-green-600]="c.estado === 'Vacío'"
                    [class.bg-orange-50]="c.estado === 'Medio'"
                    [style.color]="c.estado === 'Medio' ? '#e0a13c' : ''"
                    [class.bg-red-50]="c.estado === 'Lleno' || c.estado === 'Crítico'"
                    [class.text-red-500]="c.estado === 'Lleno' || c.estado === 'Crítico'">
                {{ c.estado }}
              </span>
            </div>

            <div class="flex justify-between items-baseline mt-4 mb-1.5">
              <span class="text-[26px] font-bold"
                    [class.text-emerald-500]="c.porcentaje < 40"
                    [class.text-amber-500]="c.porcentaje >= 40 && c.porcentaje < 85"
                    [class.text-red-500]="c.porcentaje >= 85">
                {{ c.porcentaje }}%
              </span>
              <span class="text-[11px]" style="color: #9aa5a5;">{{ c.nivelL }}/{{ c.capacidadL }} L</span>
            </div>

            <div class="w-full h-[7px] bg-gray-100 rounded-full overflow-hidden mb-2.5">
              <div class="h-full rounded-full transition-all"
                   [style.width.%]="c.porcentaje"
                   [class.bg-emerald-500]="c.porcentaje < 40"
                   [class.bg-amber-500]="c.porcentaje >= 40 && c.porcentaje < 85"
                   [class.bg-red-500]="c.porcentaje >= 85">
              </div>
            </div>

            @if (c.porcentaje >= 85) {
              <div class="mt-3 text-[11px] font-bold p-2 rounded" style="background: #fce8e8; color: #d94b4b;">
                ⚠ Nivel al {{ c.porcentaje }}% — Se requiere recolección inmediata
              </div>
            } @else {
              <div class="text-[11px]" style="color: #9aa5a5;">Última actualización: {{ ultimaActualizacion() }}</div>
            }

          </div>
        }

      </div>

      <!-- BOTTOM GRID -->
      <div class="grid grid-cols-1 lg:grid-cols-5 gap-4">

        <!-- Tabla de Estado -->
        <div class="lg:col-span-3 bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <div class="text-[14px] font-bold text-gray-800 mb-3.5">Tabla de Estado de Contenedores</div>
          <div class="overflow-x-auto">
            <table class="w-full text-[12px] border-collapse">
              <thead>
                <tr>
                  <th class="text-left text-[11px] font-semibold pb-2 border-b border-gray-100" style="color: #9aa5a5;">Contenedor</th>
                  <th class="text-left text-[11px] font-semibold pb-2 border-b border-gray-100" style="color: #9aa5a5;">Tipo</th>
                  <th class="text-left text-[11px] font-semibold pb-2 border-b border-gray-100" style="color: #9aa5a5;">Llenado</th>
                  <th class="text-left text-[11px] font-semibold pb-2 border-b border-gray-100" style="color: #9aa5a5;">Estado</th>
                  <th class="text-left text-[11px] font-semibold pb-2 border-b border-gray-100" style="color: #9aa5a5;">Actualización</th>
                </tr>
              </thead>
              <tbody>
                @for (c of contenedores(); track c.id) {
                  <tr class="transition-colors duration-150 hover:bg-gray-50/50">
                    <td class="py-2.5 border-b border-gray-50 text-gray-700 font-medium">Contenedor {{ loopIndex($index) }}</td>
                    <td class="py-2.5 border-b border-gray-50 text-gray-600">{{ c.tipo }}</td>
                    <td class="py-2.5 border-b border-gray-50 text-gray-700">{{ c.porcentaje }}%</td>
                    <td class="py-2.5 border-b border-gray-50">
                      <span class="text-[10px] font-bold px-2 py-0.5 rounded-full"
                            [class.bg-green-50]="c.estado === 'Vacío'"
                            [class.text-green-600]="c.estado === 'Vacío'"
                            [class.bg-orange-50]="c.estado === 'Medio'"
                            [style.color]="c.estado === 'Medio' ? '#e0a13c' : ''"
                            [class.bg-red-50]="c.estado === 'Lleno' || c.estado === 'Crítico'"
                            [class.text-red-500]="c.estado === 'Lleno' || c.estado === 'Crítico'">
                        {{ c.estado }}
                      </span>
                    </td>
                    <td class="py-2.5 border-b border-gray-50 text-gray-400">{{ ultimaActualizacion() }}</td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>

        <!-- Alertas y Reglas -->
        <div class="lg:col-span-2 bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <div class="text-[14px] font-bold text-gray-800 mb-3.5">Alertas de Residuos</div>

          <table class="w-full text-[12px] border-collapse">
            <thead>
              <tr>
                <th class="text-left text-[11px] font-semibold pb-2 border-b border-gray-100" style="color: #9aa5a5;">Fecha</th>
                <th class="text-left text-[11px] font-semibold pb-2 border-b border-gray-100" style="color: #9aa5a5;">Contenedor</th>
                <th class="text-left text-[11px] font-semibold pb-2 border-b border-gray-100" style="color: #9aa5a5;">Descripción</th>
              </tr>
            </thead>
            <tbody>
              <tr class="transition-colors duration-150 hover:bg-gray-50/50">
                <td class="py-2.5 border-b border-gray-50 text-gray-500">03/06/2026</td>
                <td class="py-2.5 border-b border-gray-50 font-bold" style="color: #d94b4b;">Plástico</td>
                <td class="py-2.5 border-b border-gray-50 text-gray-600">Nivel superior al 85%</td>
              </tr>
            </tbody>
          </table>

          <div class="text-[12px] font-bold text-gray-700 mt-4 mb-2">Reglas visuales:</div>
          <div class="flex items-center gap-2 text-[12px] mb-1.5" style="color: #4a5a5d;">
            <span class="w-2 h-2 rounded-full bg-green-500"></span> Verde = Vacío
          </div>
          <div class="flex items-center gap-2 text-[12px] mb-1.5" style="color: #4a5a5d;">
            <span class="w-2 h-2 rounded-full bg-amber-500"></span> Amarillo = Medio
          </div>
          <div class="flex items-center gap-2 text-[12px] mb-1.5" style="color: #4a5a5d;">
            <span class="w-2 h-2 rounded-full bg-red-500"></span> Rojo = Lleno
          </div>

          <div class="mt-3.5 text-[11px] font-bold p-2 rounded" style="background: #fce8e8; color: #d94b4b;">
            ⚠ Alerta cuando llenado ≥ 85%
          </div>
        </div>

      </div>

    </div>
  `
})
export class ResiduosPageComponent implements OnInit {
  private readonly residuosService = inject(ResiduosService);

  public readonly contenedores = this.residuosService.contenedores;

  public readonly totales = computed(() => {
    const lista = this.contenedores();
    return {
      total: lista.length,
      llenos: lista.filter(c => c.porcentaje >= 85).length,
      medios: lista.filter(c => c.porcentaje >= 30 && c.porcentaje < 85).length,
      vacios: lista.filter(c => c.porcentaje < 30).length
    };
  });

  public readonly ultimaActualizacion = computed(() => {
    const lista = this.contenedores();
    if (lista.length === 0) { return '--'; }
    return 'Disponible';
  });

  public ngOnInit(): void {
    this.residuosService.cargarDatos();
  }

  protected loopIndex(i: number): number {
    return i + 1;
  }
}
