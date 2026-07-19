import { Component, inject, signal } from '@angular/core';
import { AlertaService } from '../../../../core/services/alerta.service';

@Component({
  selector: 'app-lista-alertas-widget',
  standalone: true,
  template: `
    <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      
      <!-- Encabezado del Feed de Alertas -->
      <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div class="flex items-center gap-3">
          <h2 class="text-base font-bold text-gray-800">Alertas Activas</h2>
          @if (conteoPendientes() > 0) {
            <span class="bg-red-50 text-red-600 text-xs font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <span class="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
              {{ conteoPendientes() }} pendientes
            </span>
          }
        </div>
        <span class="text-xs text-gray-400">
          Última actualización: <span class="font-medium text-gray-500">{{ horaActualizacion() }}</span>
        </span>
      </div>

      <!-- Listado de Alertas -->
      <div class="divide-y divide-gray-100">
        @for (alerta of alertas(); track alerta.IdAlerta) {
          <div class="py-4 first:pt-0 last:pb-0 flex items-start justify-between gap-4 transition-all duration-150 hover:bg-gray-50/50 rounded-lg -mx-2 px-2">
            
            <div class="flex gap-3">
              <!-- Icono indicador de alerta -->
              <span class="w-2.5 h-2.5 rounded-full mt-1.5 shrink-0"
                    [class.bg-red-500]="alerta.IdEstadoAlerta === 1"
                    [class.bg-amber-500]="alerta.IdEstadoAlerta === 2"
                    [class.bg-blue-500]="alerta.IdEstadoAlerta === 3">
              </span>
              <div>
                <h3 class="text-sm font-bold text-red-600 leading-tight">
                  {{ sistemaNombre(alerta.IdSistema) }}
                </h3>
                <p class="text-xs text-gray-400 mt-1 font-medium leading-relaxed">
                  {{ alerta.Descripcion }}
                </p>
              </div>
            </div>

            <!-- Hora de la Alerta -->
            <div class="text-xs text-gray-400 font-mono whitespace-nowrap pt-0.5">
              {{ alerta.FechaHora.substring(11, 19) }}
            </div>

          </div>
        } @empty {
          <div class="py-8 text-center text-sm text-gray-400 font-medium">
            No hay alertas activas en la ciudad.
          </div>
        }
      </div>

    </div>
  `
})
export class ListaAlertasWidgetComponent {
  private readonly alertaService = inject(AlertaService);

  public readonly alertas = this.alertaService.alertas;
  public readonly conteoPendientes = this.alertaService.conteoPendientes;
  
  // Hora de la última actualización del feed
  public readonly horaActualizacion = signal('03/06/2026 — 21:35:12');

  protected sistemaNombre(idSistema: number): string {
    const sistemas: Record<number, string> = { 1: 'Agua', 2: 'Alumbrado', 3: 'Residuos' };
    return sistemas[idSistema] ?? `Sistema ${idSistema}`;
  }
}
