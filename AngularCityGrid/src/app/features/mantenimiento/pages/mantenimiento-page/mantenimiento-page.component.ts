import { Component, OnInit, inject, computed } from '@angular/core';
import { MantenimientoService } from '../../../../core/services/mantenimiento.service';

@Component({
  selector: 'app-mantenimiento-page',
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
          <div class="text-xs font-semibold" style="color: #8b9a9c;">Total Registros</div>
          <div class="text-[22px] font-bold text-gray-800 mt-1.5 mb-1">{{ totalRegistros() }}</div>
          <div class="text-[11px] font-bold text-blue-500">Mantenimientos</div>
        </div>

        <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <div class="w-9 h-9 rounded-lg bg-green-50 mb-3"></div>
          <div class="text-xs font-semibold" style="color: #8b9a9c;">Este Mes</div>
          <div class="text-[22px] font-bold text-gray-800 mt-1.5 mb-1">{{ esteMes() }}</div>
          <div class="text-[11px] font-bold" style="color: #2fa88a;">Junio 2026</div>
        </div>

        <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <div class="w-9 h-9 rounded-lg bg-gray-100 mb-3"></div>
          <div class="text-xs font-semibold" style="color: #8b9a9c;">Último</div>
          <div class="text-[22px] font-bold text-gray-800 mt-1.5 mb-1">{{ ultimoFecha() }}</div>
          <div class="text-[11px] font-bold text-gray-400">{{ ultimoDispositivo() }}</div>
        </div>

        <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <div class="w-9 h-9 rounded-lg bg-orange-50 mb-3"></div>
          <div class="text-xs font-semibold" style="color: #8b9a9c;">Más Intervenido</div>
          <div class="text-[22px] font-bold text-gray-800 mt-1.5 mb-1 text-sm leading-tight">{{ masIntervenido() }}</div>
          <div class="text-[11px] font-bold" style="color: #e0a13c;">{{ vecesIntervenido() }} veces</div>
        </div>

      </div>

      <!-- MAIN GRID -->
      <div class="grid grid-cols-1 lg:grid-cols-5 gap-4">

        <!-- LEFT: FORM -->
        <div class="lg:col-span-2 bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <div class="flex items-center justify-between mb-4">
            <div class="text-[14px] font-bold text-gray-800">Registrar Nuevo Mantenimiento</div>
            <span class="text-[11px] font-bold px-2.5 py-1 rounded-md" style="background: #e5f7ef; color: #2fa88a;">+ Nuevo</span>
          </div>

          <label class="block text-[12px] mb-1.5" style="color: #6d7a7c;">Dispositivo</label>
          <select class="w-full px-3 py-2.5 rounded-lg border text-[13px] mb-4 transition-all duration-200 focus:ring-2 focus:ring-teal-200 focus:border-teal-principal" style="border-color: #e6e9ea; background: #fafbfb; color: #1f2d33;">
            <option>Sensor HC-SR04 Orgánico</option>
          </select>

          <label class="block text-[12px] mb-1.5" style="color: #6d7a7c;">Tipo de mantenimiento</label>
          <div class="flex gap-2.5 mb-4">
            <span class="flex-1 text-center py-2.5 rounded-lg text-[13px] font-bold text-white transition-all duration-150" style="background: #16a99a;">Preventivo</span>
            <span class="flex-1 text-center py-2.5 rounded-lg text-[13px] font-semibold cursor-pointer transition-all duration-150 hover:brightness-95" style="background: #f4f6f6; color: #6d7a7c;">Correctivo</span>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-[12px] mb-1.5" style="color: #6d7a7c;">Fecha</label>
              <input type="text" value="2026-06-02" readonly
                     class="w-full px-3 py-2.5 rounded-lg border text-[13px] mb-4"
                     style="border-color: #e6e9ea; background: #fafbfb; color: #1f2d33;">
            </div>
            <div>
              <label class="block text-[12px] mb-1.5" style="color: #6d7a7c;">Responsable</label>
              <input type="text" value="Paola Rocha" readonly
                     class="w-full px-3 py-2.5 rounded-lg border text-[13px] mb-4"
                     style="border-color: #e6e9ea; background: #fafbfb; color: #1f2d33;">
            </div>
          </div>

          <label class="block text-[12px] mb-1.5" style="color: #6d7a7c;">Descripción</label>
          <textarea readonly rows="3"
                    class="w-full px-3 py-2.5 rounded-lg border text-[13px] mb-4 resize-none"
                    style="border-color: #e6e9ea; background: #fafbfb; color: #1f2d33;">Se realizó limpieza del sensor HC-SR04 debido a lecturas incorrectas.</textarea>

          <div class="flex items-center gap-5 mt-1">
            <button class="text-[13px] font-bold px-5 py-2.5 rounded-lg text-white border-none cursor-pointer transition-all duration-150 hover:brightness-110 active:scale-95" style="background: #16a99a;">Guardar</button>
            <span class="text-[13px] cursor-pointer transition-all duration-150 hover:text-teal-principal" style="color: #6d7a7c;">Cancelar</span>
          </div>
        </div>

        <!-- RIGHT: HISTORY + DETAIL -->
        <div class="lg:col-span-3 space-y-4">

          <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
            <div class="text-[14px] font-bold text-gray-800 mb-3.5">Historial de Mantenimientos</div>
            <div class="overflow-x-auto">
              <table class="w-full text-[12px] border-collapse">
                <thead>
                  <tr>
                    <th class="text-left text-[11px] font-semibold pb-2 border-b border-gray-100" style="color: #9aa5a5;">Fecha</th>
                    <th class="text-left text-[11px] font-semibold pb-2 border-b border-gray-100" style="color: #9aa5a5;">Dispositivo</th>
                    <th class="text-left text-[11px] font-semibold pb-2 border-b border-gray-100" style="color: #9aa5a5;">Tipo</th>
                    <th class="text-left text-[11px] font-semibold pb-2 border-b border-gray-100" style="color: #9aa5a5;">Responsable</th>
                  </tr>
                </thead>
                <tbody>
                  @for (item of historial(); track item.fecha) {
                    <tr class="transition-colors duration-150 hover:bg-gray-50/50">
                      <td class="py-2.5 border-b border-gray-50 text-gray-500">{{ item.fecha }}</td>
                      <td class="py-2.5 border-b border-gray-50 text-gray-700 font-bold">{{ item.dispositivo }}</td>
                      <td class="py-2.5 border-b border-gray-50">
                        <span class="text-[10px] font-bold px-2 py-0.5 rounded-full"
                              [class.bg-green-50]="item.tipo === 'PREVENTIVO'"
                              [class.text-green-600]="item.tipo === 'PREVENTIVO'"
                              [class.bg-red-50]="item.tipo === 'CORRECTIVO'"
                              [class.text-red-500]="item.tipo === 'CORRECTIVO'">
                          {{ item.tipo === 'PREVENTIVO' ? 'Preventivo' : item.tipo === 'CORRECTIVO' ? 'Correctivo' : item.tipo }}
                        </span>
                      </td>
                      <td class="py-2.5 border-b border-gray-50 text-gray-600">{{ item.responsable }}</td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </div>

          <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
            <div class="text-[14px] font-bold text-gray-800 mb-3.5">Detalle del mantenimiento seleccionado</div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-1">
              <div class="mb-3">
                <div class="text-[11px] mb-1" style="color: #9aa5a5;">Dispositivo:</div>
                <div class="text-[13px] font-semibold text-gray-800">Sensor HC-SR04 Orgánico</div>
              </div>
              <div class="mb-3">
                <div class="text-[11px] mb-1" style="color: #9aa5a5;">Fecha:</div>
                <div class="text-[13px] font-semibold text-gray-800">02/06/2026</div>
              </div>
              <div class="mb-3">
                <div class="text-[11px] mb-1" style="color: #9aa5a5;">Tipo:</div>
                <div class="text-[13px] font-semibold text-gray-800">Preventivo</div>
              </div>
              <div class="mb-3">
                <div class="text-[11px] mb-1" style="color: #9aa5a5;">Responsable:</div>
                <div class="text-[13px] font-semibold text-gray-800">Paola Rocha</div>
              </div>
              <div class="sm:col-span-2 mb-1">
                <div class="text-[11px] mb-1" style="color: #9aa5a5;">Descripción:</div>
                <div class="text-[13px] font-semibold text-gray-800">Limpieza del sensor y revisión de cableado.</div>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  `
})
export class MantenimientoPageComponent implements OnInit {
  private readonly mantenimientoService = inject(MantenimientoService);

  public readonly totalRegistros = computed(() => this.mantenimientoService.mantenimientos().length);

  public readonly esteMes = computed(() => {
    const junio = this.mantenimientoService.mantenimientos()
      .filter(m => m.FechaMantenimiento.startsWith('2026-06'));
    return junio.length;
  });

  public readonly ultimoFecha = computed(() => {
    const list = this.mantenimientoService.mantenimientos();
    if (list.length === 0) { return '--'; }
    return list[list.length - 1].FechaMantenimiento.substring(5, 10);
  });

  public readonly ultimoDispositivo = computed(() => {
    const list = this.mantenimientoService.mantenimientos();
    if (list.length === 0) { return '--'; }
    return `Id ${list[list.length - 1].IdComponente}`;
  });

  public readonly masIntervenido = computed(() => {
    const componentes = this.mantenimientoService.componentes();
    if (componentes.length === 0) { return '--'; }
    return componentes[0].Nombre;
  });

  public readonly vecesIntervenido = computed(() => {
    const componentes = this.mantenimientoService.componentes();
    if (componentes.length === 0) { return 0; }
    const id = componentes[0].IdComponente;
    return this.mantenimientoService.mantenimientos().filter(m => m.IdComponente === id).length;
  });

  public readonly historial = computed(() =>
    this.mantenimientoService.mantenimientos().map(m => ({
      fecha: m.FechaMantenimiento.substring(0, 10),
      dispositivo: `Componente ${m.IdComponente}`,
      tipo: m.Tipo,
      responsable: `Usuario ${m.IdUsuario}`
    }))
  );

  public ngOnInit(): void {
    this.mantenimientoService.cargarDatos();
  }
}
