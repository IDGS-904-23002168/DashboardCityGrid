import { Component, OnInit, inject, computed } from '@angular/core';
import { DatePipe } from '@angular/common';
import { AlertaService } from '../../../../core/services/alerta.service';

@Component({
  selector: 'app-alertas-page',
  standalone: true,
  imports: [DatePipe],
  template: `
    <div class="space-y-6">

      <div class="flex items-center">
        <span class="bg-teal-principal text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm">
          Monitoreo
        </span>
      </div>

      <!-- KPI CARDS -->
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">

        <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <div class="w-9 h-9 rounded-lg bg-blue-50 mb-3"></div>
          <div class="text-xs font-semibold" style="color: #8b9a9c;">Total Alertas</div>
          <div class="text-[22px] font-bold text-gray-800 mt-1.5 mb-1">{{ totalAlertas() }}</div>
          <div class="text-[11px] font-bold text-blue-500">Registradas</div>
        </div>

        <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <div class="w-9 h-9 rounded-lg bg-red-50 mb-3"></div>
          <div class="text-xs font-semibold" style="color: #8b9a9c;">Alertas Activas</div>
          <div class="text-[22px] font-bold text-gray-800 mt-1.5 mb-1">{{ alertasPendientes() }}</div>
          <div class="text-[11px] font-bold" style="color: #e05c5c;">Requieren atención</div>
        </div>

        <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <div class="w-9 h-9 rounded-lg bg-green-50 mb-3"></div>
          <div class="text-xs font-semibold" style="color: #8b9a9c;">Resueltas</div>
          <div class="text-[22px] font-bold text-gray-800 mt-1.5 mb-1">{{ resueltas() }}</div>
          <div class="text-[11px] font-bold" style="color: #2fa88a;">Solucionadas</div>
        </div>

        <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <div class="w-9 h-9 rounded-lg bg-orange-50 mb-3"></div>
          <div class="text-xs font-semibold" style="color: #8b9a9c;">Última Alerta</div>
          <div class="text-[22px] font-bold text-gray-800 mt-1.5 mb-1">{{ ultimaFecha() }}</div>
          <div class="text-[11px] font-bold" style="color: #e0a13c;">{{ ultimaDescripcion() }}</div>
        </div>

      </div>

      <!-- FILTER BAR -->
      <div class="bg-white rounded-xl px-5 py-3 shadow-sm border border-gray-100 flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-2.5 flex-wrap">
          <span class="text-[12px]" style="color: #8b9a9c;">Filtros:</span>
          <span class="text-[12px] px-3.5 py-1.5 rounded-md font-semibold text-white transition-all duration-150" style="background: #16a99a;">Todos</span>
          <span class="text-[12px] px-3.5 py-1.5 rounded-md cursor-pointer transition-all duration-150 hover:brightness-95" style="background: #f4f6f6; color: #6d7a7c;">Residuos</span>
          <span class="text-[12px] px-3.5 py-1.5 rounded-md cursor-pointer transition-all duration-150 hover:brightness-95" style="background: #f4f6f6; color: #6d7a7c;">Agua</span>
          <span class="text-[12px] px-3.5 py-1.5 rounded-md cursor-pointer transition-all duration-150 hover:brightness-95" style="background: #f4f6f6; color: #6d7a7c;">Alumbrado</span>
          <span class="text-[12px] px-3.5 py-1.5 rounded-md cursor-pointer transition-all duration-150 hover:brightness-95" style="background: #f4f6f6; color: #6d7a7c;">Activas</span>
          <span class="text-[12px] px-3.5 py-1.5 rounded-md cursor-pointer transition-all duration-150 hover:brightness-95" style="background: #f4f6f6; color: #6d7a7c;">Resueltas</span>
        </div>
        <div class="flex items-center gap-3 text-[12px]" style="color: #6d7a7c;">
          <span>📅 Fecha</span>
          <span>Sistema ▾</span>
        </div>
      </div>

      <!-- BOTTOM GRID -->
      <div class="grid grid-cols-1 lg:grid-cols-5 gap-4">

        <!-- Alertas Recientes -->
        <div class="lg:col-span-3 bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <div class="text-[14px] font-bold text-gray-800 mb-3.5">Alertas Recientes</div>
          <div class="overflow-x-auto">
            <table class="w-full text-[12px] border-collapse">
              <thead>
                <tr>
                  <th class="text-left text-[11px] font-semibold pb-2 border-b border-gray-100" style="color: #9aa5a5;">Fecha y Hora</th>
                  <th class="text-left text-[11px] font-semibold pb-2 border-b border-gray-100" style="color: #9aa5a5;">Sistema</th>
                  <th class="text-left text-[11px] font-semibold pb-2 border-b border-gray-100" style="color: #9aa5a5;">Descripción</th>
                  <th class="text-left text-[11px] font-semibold pb-2 border-b border-gray-100" style="color: #9aa5a5;">Estado</th>
                </tr>
              </thead>
              <tbody>
                @for (alerta of alertaService.alertas(); track alerta.IdAlerta) {
                  <tr class="transition-colors duration-150 hover:bg-gray-50/50">
                    <td class="py-2.5 border-b border-gray-50 text-gray-500">{{ alerta.FechaHora | date:'dd/MM/yyyy HH:mm' }}</td>
                    <td class="py-2.5 border-b border-gray-50 text-gray-700 font-bold">{{ sistemaNombre(alerta.IdSistema) }}</td>
                    <td class="py-2.5 border-b border-gray-50 text-gray-600">{{ alerta.Descripcion }}</td>
                    <td class="py-2.5 border-b border-gray-50">
                      <span class="text-[10px] font-bold px-2 py-0.5 rounded-full"
                            [class]="claseEstado(alerta.IdEstadoAlerta)">
                        {{ estadoNombre(alerta.IdEstadoAlerta) }}
                      </span>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>

        <!-- Detalle de la Alerta -->
        <div class="lg:col-span-2 bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <div class="text-[14px] font-bold text-gray-800 mb-3.5">Detalle de la Alerta</div>

          <div class="flex items-center gap-2 text-[12px] font-bold p-2.5 rounded-lg mb-4" style="background: #fce8e8; color: #d94b4b;">
            🔴 Activa &nbsp; 04/06/2026 21:35:00
          </div>

          <div class="mb-4">
            <div class="text-[11px] mb-1" style="color: #9aa5a5;">Sistema afectado:</div>
            <div class="text-[14px] font-semibold text-gray-800">Residuos</div>
          </div>

          <div class="mb-4">
            <div class="text-[11px] mb-1" style="color: #9aa5a5;">Descripción:</div>
            <div class="text-[14px] font-semibold text-gray-800">Contenedor Plástico al 90%</div>
          </div>

          <div class="mb-4">
            <div class="text-[11px] mb-1" style="color: #9aa5a5;">Valor detectado:</div>
            <div class="text-[14px] font-semibold text-gray-800">90% de capacidad</div>
          </div>

          <div class="mb-4">
            <div class="text-[11px] mb-1" style="color: #9aa5a5;">Estado:</div>
            <div class="text-[14px] font-semibold" style="color: #e05c5c;">Activa</div>
          </div>

          <div class="mb-4">
            <div class="text-[11px] mb-1" style="color: #9aa5a5;">Dispositivo:</div>
            <div class="text-[14px] font-semibold text-gray-800">HC-SR04 C-03</div>
          </div>

        </div>

      </div>

    </div>
  `
})
export class AlertasPageComponent implements OnInit {
  public readonly alertaService = inject(AlertaService);

  public readonly alertasPendientes = this.alertaService.conteoPendientes;

  public readonly totalAlertas = computed(() => this.alertaService.alertas().length);

  public readonly resueltas = computed(() =>
    this.alertaService.alertas().filter(a => a.IdEstadoAlerta === 3).length
  );

  public readonly ultimaFecha = computed(() => {
    const list = this.alertaService.alertas();
    if (list.length === 0) { return '--'; }
    return list[list.length - 1].FechaHora.substring(5, 16);
  });

  public readonly ultimaDescripcion = computed(() => {
    const list = this.alertaService.alertas();
    if (list.length === 0) { return '--'; }
    return this.sistemaNombre(list[list.length - 1].IdSistema) + ' — ' + list[list.length - 1].Descripcion.substring(0, 20);
  });

  public ngOnInit(): void {
    this.alertaService.obtenerAlertas();
  }

  protected sistemaNombre(idSistema: number): string {
    const sistemas: Record<number, string> = { 1: 'Agua', 2: 'Alumbrado', 3: 'Residuos' };
    return sistemas[idSistema] ?? `Sistema ${idSistema}`;
  }

  protected estadoNombre(idEstado: number): string {
    const estados: Record<number, string> = { 1: 'Activa', 2: 'En seguimiento', 3: 'Resuelta' };
    return estados[idEstado] ?? `Estado ${idEstado}`;
  }

  protected claseEstado(idEstado: number): string {
    if (idEstado === 1) return 'bg-red-50 text-red-500';
    if (idEstado === 2) return 'bg-blue-50 text-blue-500';
    return 'bg-green-50 text-green-600';
  }
}
