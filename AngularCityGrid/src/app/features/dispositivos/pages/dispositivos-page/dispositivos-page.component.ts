import { Component, OnInit, inject, computed } from '@angular/core';
import { DispositivosService } from '../../../../core/services/dispositivos.service';

@Component({
  selector: 'app-dispositivos-page',
  standalone: true,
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
          <div class="text-xs font-semibold" style="color: #8b9a9c;">Total Dispositivos</div>
          <div class="text-[22px] font-bold text-gray-800 mt-1.5 mb-1">{{ totalDispositivos() }}</div>
          <div class="text-[11px] font-bold text-blue-500">Registrados</div>
        </div>

        <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <div class="w-9 h-9 rounded-lg bg-green-50 mb-3"></div>
          <div class="text-xs font-semibold" style="color: #8b9a9c;">Conectados</div>
          <div class="text-[22px] font-bold text-gray-800 mt-1.5 mb-1">{{ conectados() }}</div>
          <div class="text-[11px] font-bold" style="color: #2fa88a;">Transmitiendo OK</div>
        </div>

        <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <div class="w-9 h-9 rounded-lg bg-red-50 mb-3"></div>
          <div class="text-xs font-semibold" style="color: #8b9a9c;">Desconectados</div>
          <div class="text-[22px] font-bold text-gray-800 mt-1.5 mb-1">{{ desconectados() }}</div>
          <div class="text-[11px] font-bold" style="color: #e05c5c;">Sin respuesta</div>
        </div>

        <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <div class="w-9 h-9 rounded-lg bg-green-50 mb-3"></div>
          <div class="text-xs font-semibold" style="color: #8b9a9c;">Estado de la Red</div>
          <div class="text-[22px] font-bold text-gray-800 mt-1.5 mb-1">{{ estadoRed() }}</div>
          <div class="text-[11px] font-bold" style="color: #2fa88a;">{{ pctOnline() }}% online</div>
        </div>

      </div>

      <!-- BOTTOM GRID -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">

        <!-- Estado de Dispositivos -->
        <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <div class="text-[14px] font-bold text-gray-800 mb-3.5">Estado de Dispositivos</div>
          <div class="overflow-x-auto">
            <table class="w-full text-[12px] border-collapse">
              <thead>
                <tr>
                  <th class="text-left text-[11px] font-semibold pb-2 border-b border-gray-100" style="color: #9aa5a5;">Nombre</th>
                  <th class="text-left text-[11px] font-semibold pb-2 border-b border-gray-100" style="color: #9aa5a5;">Tipo</th>
                  <th class="text-left text-[11px] font-semibold pb-2 border-b border-gray-100" style="color: #9aa5a5;">Estado</th>
                </tr>
              </thead>
              <tbody>
                @for (d of dispositivosService.dispositivos(); track d.nombre) {
                  <tr class="transition-colors duration-150 hover:bg-gray-50/50">
                    <td class="py-2.5 border-b border-gray-50 text-gray-700 font-bold">{{ d.nombre }}</td>
                    <td class="py-2.5 border-b border-gray-50 text-gray-600">{{ d.tipo }}</td>
                    <td class="py-2.5 border-b border-gray-50">
                      <span class="inline-flex items-center gap-1.5 text-[12px] font-bold"
                            [class]="claseEstado(d.estado)">
                        <span class="w-1.5 h-1.5 rounded-full"
                              [class.bg-green-500]="d.estado === 'Conectado'"
                              [class.bg-red-500]="d.estado === 'Desconectado'"
                              [class.bg-blue-500]="d.estado === 'Reconectado'"></span>
                        {{ d.estado }}
                      </span>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>

        <!-- Historial de Conexiones -->
        <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <div class="text-[14px] font-bold text-gray-800 mb-3.5">Historial de Conexiones</div>
          <div class="overflow-x-auto">
            <table class="w-full text-[12px] border-collapse">
              <thead>
                <tr>
                  <th class="text-left text-[11px] font-semibold pb-2 border-b border-gray-100" style="color: #9aa5a5;">Fecha</th>
                  <th class="text-left text-[11px] font-semibold pb-2 border-b border-gray-100" style="color: #9aa5a5;">Dispositivo</th>
                  <th class="text-left text-[11px] font-semibold pb-2 border-b border-gray-100" style="color: #9aa5a5;">Evento</th>
                </tr>
              </thead>
              <tbody>
                @for (h of historial(); track h.fecha) {
                  <tr class="transition-colors duration-150 hover:bg-gray-50/50">
                    <td class="py-2.5 border-b border-gray-50 text-gray-500">{{ h.fecha }}</td>
                    <td class="py-2.5 border-b border-gray-50 text-gray-700 font-bold">{{ h.dispositivo }}</td>
                    <td class="py-2.5 border-b border-gray-50">
                      <span class="inline-flex items-center gap-1.5 text-[12px] font-bold"
                            [class]="claseEstado(h.evento)">
                        {{ h.evento }}
                      </span>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  `
})
export class DispositivosPageComponent implements OnInit {
  public readonly dispositivosService = inject(DispositivosService);

  public readonly totalDispositivos = computed(() => this.dispositivosService.dispositivos().length);

  public readonly conectados = computed(() =>
    this.dispositivosService.dispositivos().filter(d => d.estado === 'Conectado').length
  );

  public readonly desconectados = computed(() =>
    this.dispositivosService.dispositivos().filter(d => d.estado === 'Desconectado').length
  );

  public readonly pctOnline = computed(() => {
    const total = this.dispositivosService.dispositivos().length;
    if (total === 0) { return 0; }
    return Math.round((this.conectados() / total) * 100);
  });

  public readonly estadoRed = computed(() => {
    const pct = this.pctOnline();
    if (pct >= 75) return 'Bueno';
    if (pct >= 50) return 'Regular';
    return 'Malo';
  });

  public readonly historial = computed<Array<{ fecha: string; dispositivo: string; evento: string }>>(() => {
    return this.dispositivosService.dispositivos().map(d => ({
      fecha: new Date().toLocaleDateString('es-MX') + ' ' + new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' }),
      dispositivo: d.nombre,
      evento: d.estado
    }));
  });

  public ngOnInit(): void {
    this.dispositivosService.cargarDatos();
  }

  protected claseEstado(estado: string): string {
    if (estado === 'Conectado')    return 'text-green-600';
    if (estado === 'Desconectado') return 'text-red-500';
    if (estado === 'Reconectado')  return 'text-blue-500';
    return 'text-gray-500';
  }
}
