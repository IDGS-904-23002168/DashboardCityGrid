import { Component, OnInit, inject, computed } from '@angular/core';
import { AlumbradoService } from '../../../../core/services/alumbrado.service';

@Component({
  selector: 'app-alumbrado-page',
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
          <div class="w-9 h-9 rounded-lg bg-amber-50 mb-3"></div>
          <div class="text-xs font-semibold" style="color: #8b9a9c;">Estado General</div>
          <div class="text-[22px] font-bold text-gray-800 mt-1.5 mb-1">{{ alumbrado().encendido ? 'Encendido' : 'Apagado' }}</div>
          <div class="text-[11px] font-bold" style="color: #2fa88a;">Sistema {{ alumbrado().modo.toLowerCase() }}</div>
        </div>

        <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <div class="w-9 h-9 rounded-lg bg-teal-50 mb-3"></div>
          <div class="text-xs font-semibold" style="color: #8b9a9c;">Luminarias ON</div>
          <div class="text-[22px] font-bold text-gray-800 mt-1.5 mb-1">{{ luminariasOn() }} / {{ totalLuminarias() }}</div>
          <div class="text-[11px] font-bold" style="color: #2fa88a;">{{ luminariasOn() === totalLuminarias() ? 'Todos los postes' : 'Algunos postes' }}</div>
        </div>

        <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <div class="w-9 h-9 rounded-lg bg-gray-100 mb-3"></div>
          <div class="text-xs font-semibold" style="color: #8b9a9c;">Luminarias OFF</div>
          <div class="text-[22px] font-bold text-gray-800 mt-1.5 mb-1">{{ luminariasOff() }}</div>
          <div class="text-[11px] font-bold text-gray-400">{{ luminariasOff() === 0 ? 'Sin apagados' : 'Requieren atención' }}</div>
        </div>

        <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <div class="w-9 h-9 rounded-lg bg-blue-50 mb-3"></div>
          <div class="text-xs font-semibold" style="color: #8b9a9c;">Última Actualización</div>
          <div class="text-[22px] font-bold text-gray-800 mt-1.5 mb-1">{{ ultimaHora() }}</div>
          <div class="text-[11px] font-bold text-blue-500">{{ ultimaFecha() }}</div>
        </div>

      </div>

      <!-- MIDDLE GRID -->
      <div class="grid grid-cols-1 lg:grid-cols-5 gap-4">

        <!-- Estado de Luminarias + LDR -->
        <div class="lg:col-span-2 bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <div class="text-[14px] font-bold text-gray-800">Estado de Luminarias</div>
          <div class="text-[11px] mt-0.5 mb-3.5" style="color: #9aa5a5;">{{ totalLuminarias() }} postes &middot; Modo {{ alumbrado().modo.toLowerCase() }}</div>

          <table class="w-full text-[12px] border-collapse">
            <thead>
              <tr>
                <th class="text-left text-[11px] font-semibold pb-2 border-b border-gray-100" style="color: #9aa5a5;">ID</th>
                <th class="text-left text-[11px] font-semibold pb-2 border-b border-gray-100" style="color: #9aa5a5;">Estado</th>
                <th class="text-left text-[11px] font-semibold pb-2 border-b border-gray-100" style="color: #9aa5a5;">Último cambio</th>
              </tr>
            </thead>
            <tbody>
              @for (luz of listaPostes(); track luz.id) {
                <tr class="transition-colors duration-150 hover:bg-gray-50/50">
                  <td class="py-2.5 border-b border-gray-50 text-gray-700 font-medium">{{ luz.id }}</td>
                  <td class="py-2.5 border-b border-gray-50">
                    <span class="inline-flex items-center gap-1.5 text-[12px] font-bold" style="color: #2fa88a;">
                      <span class="w-1.5 h-1.5 rounded-full" style="background: #2fa88a;"></span>
                      {{ luz.estado }}
                    </span>
                  </td>
                  <td class="py-2.5 border-b border-gray-50" style="color: #3b82c4;">{{ luz.ultimoCambio }}</td>
                </tr>
              }
            </tbody>
          </table>

          <div class="mt-5 text-[13px] font-bold text-gray-800">Lectura del Sensor LDR</div>
          <div class="mt-3.5">
            <div class="flex justify-between items-center py-2.5 border-b border-gray-50 text-[13px]">
              <span style="color: #6d7a7c;">Valor actual LDR</span>
              <span class="font-bold text-gray-700">{{ valorLdrActual() }} lx</span>
            </div>
            <div class="flex justify-between items-center py-2.5 border-b border-gray-50 text-[13px]">
              <span style="color: #6d7a7c;">Interpretación</span>
              <span class="font-bold" [class.text-orange-500]="alumbrado().nivelLDR === 'Bajo'" [class.text-blue-500]="alumbrado().nivelLDR === 'Alto'" [class.text-amber-500]="alumbrado().nivelLDR === 'Medio'">
                Nivel {{ alumbrado().nivelLDR.toLowerCase() }}
              </span>
            </div>
            <div class="flex justify-between items-center py-2.5 border-b-0 text-[13px]">
              <span style="color: #6d7a7c;">Estado ambiental</span>
              <span class="font-bold text-blue-500">{{ alumbrado().encendido ? 'Noche' : 'Día' }}</span>
            </div>
          </div>
        </div>

        <!-- Gráfica LDR -->
        <div class="lg:col-span-3 bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <div class="text-[14px] font-bold text-gray-800">Gráfica del Sensor LDR — últimas 12 horas</div>
          <div class="h-3"></div>

          <div class="flex items-end gap-1.5 h-40 pt-2.5 px-2.5 border-b border-gray-100">
            @for (barra of barrasLDR(); track barra.hora) {
              <div class="flex-1 flex items-end justify-center">
                @if (barra.valor > 0) {
                  <div class="w-3.5 rounded-t-sm transition-all duration-500"
                       [style.height.px]="barra.valor"
                       [style.background]="barra.valor > 90 ? '#1fb6c9' : '#e0664a'">
                  </div>
                }
              </div>
            }
          </div>
          <div class="flex gap-1.5 px-2.5 pt-1.5">
            @for (barra of barrasLDR(); track barra.hora) {
              <span class="flex-1 text-center text-[10px]" style="color: #9aa5a5;">{{ barra.hora }}</span>
            }
          </div>

          <div class="flex gap-5 mt-3.5 text-[11px]" style="color: #6d7a7c;">
            <div class="flex items-center gap-1.5">
              <span class="w-2 h-2 rounded-full" style="background: #1fb6c9;"></span>
              LDR alto (día)
            </div>
            <div class="flex items-center gap-1.5">
              <span class="w-2 h-2 rounded-full" style="background: #e0664a;"></span>
              LDR bajo — alumbrado encendido
            </div>
          </div>
        </div>

      </div>

      <!-- BOTTOM FULL PANEL -->
      <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
        <div class="text-[14px] font-bold text-gray-800 mb-3.5">Registro de Encendido / Apagado Automático</div>
        <div class="overflow-x-auto">
          <table class="w-full text-[12px] border-collapse">
            <thead>
              <tr>
                <th class="text-left text-[11px] font-semibold pb-2 border-b border-gray-100" style="color: #9aa5a5;">Luminaria</th>
                <th class="text-left text-[11px] font-semibold pb-2 border-b border-gray-100" style="color: #9aa5a5;">Evento</th>
                <th class="text-left text-[11px] font-semibold pb-2 border-b border-gray-100" style="color: #9aa5a5;">Valor LDR</th>
                <th class="text-left text-[11px] font-semibold pb-2 border-b border-gray-100" style="color: #9aa5a5;">Hora</th>
                <th class="text-left text-[11px] font-semibold pb-2 border-b border-gray-100" style="color: #9aa5a5;">Fuente de energía</th>
              </tr>
            </thead>
            <tbody>
              @for (evento of eventos(); track evento.hora) {
                <tr class="transition-colors duration-150 hover:bg-gray-50/50">
                  <td class="py-2.5 border-b border-gray-50 text-gray-700">{{ evento.luminaria }}</td>
                  <td class="py-2.5 border-b border-gray-50">
                    <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full"
                          [class]="evento.accion === 'Encendido' ? 'bg-green-50 text-green-600' : 'bg-gray-100 text-gray-500'">
                      {{ evento.accion }}
                    </span>
                  </td>
                  <td class="py-2.5 border-b border-gray-50 text-gray-600">{{ evento.valorLDR }}</td>
                  <td class="py-2.5 border-b border-gray-50 text-gray-600">{{ evento.hora }}</td>
                  <td class="py-2.5 border-b border-gray-50 text-gray-500">{{ evento.fuente }}</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>

    </div>
  `
})
export class AlumbradoPageComponent implements OnInit {
  private readonly alumbradoService = inject(AlumbradoService);

  public readonly alumbrado = this.alumbradoService.estadoAlumbrado;

  public readonly totalLuminarias = computed(() => this.alumbradoService.luminarias().length);
  public readonly luminariasOn = computed(() => this.alumbradoService.luminarias().filter(l => l.Estado).length);
  public readonly luminariasOff = computed(() => this.alumbradoService.luminarias().filter(l => !l.Estado).length);

  public readonly listaPostes = computed(() =>
    this.alumbradoService.luminarias().map(l => ({
      id: l.Nombre,
      estado: l.Estado ? 'Encendida' : 'Apagada',
      ultimoCambio: '--'
    }))
  );

  public readonly valorLdrActual = computed(() => {
    const lecturas = this.alumbradoService.lecturas();
    if (lecturas.length === 0) { return 0; }
    return lecturas[lecturas.length - 1].ValorLdr;
  });

  public readonly ultimaHora = computed(() => {
    const lecturas = this.alumbradoService.lecturas();
    if (lecturas.length === 0) { return '--'; }
    return lecturas[lecturas.length - 1].FechaHora.substring(11, 16);
  });

  public readonly ultimaFecha = computed(() => {
    const lecturas = this.alumbradoService.lecturas();
    if (lecturas.length === 0) { return '--'; }
    return lecturas[lecturas.length - 1].FechaHora.substring(0, 10);
  });

  public readonly barrasLDR = computed(() => {
    const lecturas = this.alumbradoService.lecturas();
    return lecturas.slice(-12).map(l => ({
      hora: l.FechaHora.substring(11, 13),
      valor: Math.round(l.ValorLdr / 10)
    }));
  });

  public readonly eventos = computed(() => {
    const lecturas = this.alumbradoService.lecturas();
    return lecturas.slice(-5).map(l => ({
      luminaria: `Luminaria ${l.IdLuminaria}`,
      accion: l.ValorLdr < 300 ? 'Encendido' : 'Apagado',
      valorLDR: `${l.ValorLdr} lx`,
      hora: l.FechaHora.substring(11, 19),
      fuente: 'Sensor LDR'
    }));
  });

  public ngOnInit(): void {
    this.alumbradoService.cargarDatos();
  }
}
