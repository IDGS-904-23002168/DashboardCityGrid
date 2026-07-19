import { Component, OnInit, inject, computed } from '@angular/core';
import { AguaService } from '../../../../core/services/agua.service';
import { GraficoCircularComponent } from '../../../../shared/components/grafico-circular/grafico-circular.component';

@Component({
  selector: 'app-agua-page',
  standalone: true,
  imports: [GraficoCircularComponent],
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
          <div class="w-9 h-9 rounded-lg bg-teal-50 mb-3"></div>
          <div class="text-xs font-semibold" style="color: #8b9a9c;">Estado del Sistema</div>
          <div class="text-[22px] font-bold text-gray-800 mt-1.5 mb-1">{{ sistemaActivo() }}</div>
          <div class="text-[11px] font-bold" style="color: #2fa88a;">Funcionando</div>
        </div>

        <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <div class="w-9 h-9 rounded-lg bg-blue-50 mb-3"></div>
          <div class="text-xs font-semibold" style="color: #8b9a9c;">Nivel del Depósito</div>
          <div class="text-[22px] font-bold text-gray-800 mt-1.5 mb-1">{{ tanque().porcentajeNivel }}%</div>
          <div class="text-[11px] font-bold text-blue-500">{{ tanque().estadoNivel }}</div>
        </div>

        <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <div class="w-9 h-9 rounded-lg bg-amber-50 mb-3"></div>
          <div class="text-xs font-semibold" style="color: #8b9a9c;">Bomba de Agua</div>
          <div class="text-[22px] font-bold text-gray-800 mt-1.5 mb-1">{{ tanque().bombaAgua === 'ON' ? 'Encendida' : 'Apagada' }}</div>
          <div class="text-[11px] font-bold" style="color: #2fa88a;">{{ tanque().sistemaRiego === 'Activo' ? 'Regando áreas' : 'Riego inactivo' }}</div>
        </div>

        <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <div class="w-9 h-9 rounded-lg bg-gray-100 mb-3"></div>
          <div class="text-xs font-semibold" style="color: #8b9a9c;">Última Actualización</div>
          <div class="text-[22px] font-bold text-gray-800 mt-1.5 mb-1">{{ ultimaActualizacion() }}</div>
          <div class="text-[11px] font-bold text-gray-400">{{ ultimaFechaActualizacion() }}</div>
        </div>

      </div>

      <!-- MIDDLE GRID -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">

        <!-- Nivel del Tanque -->
        <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <div class="text-[13px] font-bold text-gray-800 mb-4">Nivel del Tanque</div>
          <div class="flex flex-col items-center py-2">
            <app-grafico-circular [porcentaje]="tanque().porcentajeNivel" etiqueta="Almacenamiento"></app-grafico-circular>
          </div>
          <div class="w-full h-[7px] bg-gray-100 rounded-full overflow-hidden mt-3 mb-2.5">
            <div class="h-full rounded-full transition-all" [style.width.%]="tanque().porcentajeNivel"
                 [class.bg-blue-500]="tanque().porcentajeNivel > 50"
                 [class.bg-amber-500]="tanque().porcentajeNivel <= 50 && tanque().porcentajeNivel > 20"
                 [class.bg-red-500]="tanque().porcentajeNivel <= 20">
            </div>
          </div>
          <div class="text-center text-[11px] font-bold text-blue-500">Estado: {{ tanque().estadoNivel }}</div>
        </div>

        <!-- Humedad del Suelo -->
        <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <div class="text-[13px] font-bold text-gray-800 mb-4">Humedad del Suelo</div>
          <div class="flex flex-col items-center py-2">
            <app-grafico-circular [porcentaje]="humedad()" etiqueta="Humedad"></app-grafico-circular>
          </div>
          <div class="w-full h-[7px] bg-gray-100 rounded-full overflow-hidden mt-3 mb-2.5">
            <div class="h-full rounded-full transition-all" [style.width.%]="humedad()"
                 [class.bg-amber-500]="true"
                 style="background: #e0a13c;">
            </div>
          </div>
          <div class="text-center text-[11px] font-bold" style="color: #e0a13c;">Estado: {{ estadoHumedad() }}</div>
        </div>

        <!-- Indicador Visual -->
        <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <div class="text-[13px] font-bold text-gray-800 mb-4">Indicador Visual del Sistema</div>
          <div class="indicator-row">
            <div class="flex items-center gap-2 text-[13px]" style="color: #4a5a5d;">
              <span>💧</span> Tanque
            </div>
            <span class="font-bold text-[13px]" style="color: #1fb6c9;">{{ tanque().porcentajeNivel }}%</span>
          </div>
          <div class="indicator-row">
            <div class="flex items-center gap-2 text-[13px]" style="color: #4a5a5d;">
              <span>🌱</span> Humedad
            </div>
            <span class="font-bold text-[13px]" style="color: #e0a13c;">{{ humedad() }}%</span>
          </div>
          <div class="indicator-row">
            <div class="flex items-center gap-2 text-[13px]" style="color: #4a5a5d;">
              <span>⚙</span> Bomba
            </div>
            <span class="font-bold text-[13px]" style="color: #2fa88a;">{{ tanque().bombaAgua === 'ON' ? 'Encendida' : 'Apagada' }}</span>
          </div>
        </div>

      </div>

      <!-- BOTTOM GRID -->
      <div class="grid grid-cols-1 lg:grid-cols-5 gap-4">

        <!-- Alertas -->
        <div class="lg:col-span-2 bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <div class="text-[13px] font-bold text-gray-800 mb-4">Alertas del Sistema de Agua</div>

          <div class="rounded-lg p-3 mb-3 transition-all duration-150 hover:brightness-95" style="background: #fdeaea;">
            <div class="text-[12px] font-bold" style="color: #d94b4b;">⚠ Nivel de agua bajo</div>
            <div class="text-[11px] mt-1" style="color: #6d7a7c;">Nivel actual: {{ tanque().porcentajeNivel }}%</div>
          </div>

          <div class="rounded-lg p-3 mb-3 transition-all duration-150 hover:brightness-95" style="background: #fdf1e0;">
            <div class="text-[12px] font-bold" style="color: #d99a3c;">⚠ Suelo seco detectado</div>
            <div class="text-[11px] mt-1" style="color: #6d7a7c;">Humedad actual: {{ humedad() }}%</div>
          </div>

          <div class="rounded-lg p-3 transition-all duration-150 hover:brightness-95" style="background: #fdf1e0;">
            <div class="text-[12px] font-bold" style="color: #d99a3c;">⚠ Tanque insuficiente para riego</div>
            <div class="text-[11px] mt-1" style="color: #6d7a7c;">Nivel mínimo requerido: 20%</div>
          </div>

        </div>

        <!-- Registro de Eventos -->
        <div class="lg:col-span-3 bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <div class="text-[13px] font-bold text-gray-800 mb-4">Registro de Eventos</div>
          <div class="overflow-x-auto">
            <table class="w-full text-[12px] border-collapse">
              <thead>
                <tr>
                  <th class="text-left text-[11px] font-semibold pb-2 border-b border-gray-100" style="color: #9aa5a5;">Evento</th>
                  <th class="text-left text-[11px] font-semibold pb-2 border-b border-gray-100" style="color: #9aa5a5;">Descripción</th>
                  <th class="text-left text-[11px] font-semibold pb-2 border-b border-gray-100" style="color: #9aa5a5;">Valor</th>
                  <th class="text-left text-[11px] font-semibold pb-2 border-b border-gray-100" style="color: #9aa5a5;">Fecha</th>
                </tr>
              </thead>
              <tbody>
                @for (evento of eventos(); track evento.valor) {
                  <tr class="transition-colors duration-150 hover:bg-gray-50/50">
                    <td class="py-2.5 border-b border-gray-50">
                      <span class="text-[10px] font-bold px-2 py-0.5 rounded-full"
                            [style.background]="evento.chipBg"
                            [style.color]="evento.chipColor">
                        {{ evento.nombre }}
                      </span>
                    </td>
                    <td class="py-2.5 border-b border-gray-50 text-gray-600">{{ evento.descripcion }}</td>
                    <td class="py-2.5 border-b border-gray-50 text-gray-700 font-medium">{{ evento.valor }}</td>
                    <td class="py-2.5 border-b border-gray-50 text-gray-400">{{ evento.fecha }}</td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  `,
  styles: [`
    .indicator-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 10px 0;
      border-bottom: 1px solid #f2f4f4;
    }
    .indicator-row:last-child {
      border-bottom: none;
    }
  `]
})
export class AguaPageComponent implements OnInit {
  private readonly aguaService = inject(AguaService);

  public readonly tanque = this.aguaService.estadoTanque;

  public readonly humedad = computed(() => {
    const lecturas = this.aguaService.lecturas();
    if (lecturas.length === 0) { return 0; }
    const ultima = lecturas[lecturas.length - 1];
    const nivel = Number(ultima.NivelAgua);
    return Math.max(0, Math.min(100, Math.round(100 - nivel)));
  });

  public readonly estadoHumedad = computed(() => {
    const h = this.humedad();
    if (h <= 20) return 'Suelo muy seco';
    if (h <= 40) return 'Suelo seco';
    if (h <= 60) return 'Suelo normal';
    return 'Suelo húmedo';
  });

  public readonly sistemaActivo = computed(() => {
    return this.aguaService.tanques().length > 0 ? 'Activo' : 'Inactivo';
  });

  public readonly ultimaActualizacion = computed(() => {
    const lecturas = this.aguaService.lecturas();
    if (lecturas.length === 0) { return '--'; }
    const ultima = lecturas[lecturas.length - 1];
    return ultima.FechaHora.substring(11, 16);
  });

  public readonly ultimaFechaActualizacion = computed(() => {
    const lecturas = this.aguaService.lecturas();
    if (lecturas.length === 0) { return '--'; }
    const ultima = lecturas[lecturas.length - 1];
    return ultima.FechaHora.substring(0, 10);
  });

  public readonly eventos = computed(() => {
    const lecturas = this.aguaService.lecturas();
    const bombas = this.aguaService.bombas();
    const eventosArr: Array<{ nombre: string; chipBg: string; chipColor: string; descripcion: string; valor: string; fecha: string }> = [];

    for (const lectura of lecturas.slice(-10)) {
      const nivel = Number(lectura.NivelAgua);
      const fecha = lectura.FechaHora.substring(5, 16);
      if (nivel <= 20) {
        eventosArr.push({ nombre: 'Nivel bajo', chipBg: '#fce8e8', chipColor: '#e05c5c', descripcion: 'Almacenamiento crítico', valor: `${nivel}%`, fecha });
      } else {
        eventosArr.push({ nombre: 'Lectura normal', chipBg: '#e6f0fb', chipColor: '#3b82c4', descripcion: 'Nivel del tanque', valor: `${nivel}%`, fecha });
      }
    }

    for (const bomba of bombas) {
      const fecha = bomba.FechaActualizacion.substring(5, 16);
      const nombre = bomba.Estado ? 'Bomba activada' : 'Bomba detenida';
      const chipBg = bomba.Estado ? '#e5f7ef' : '#f1f2f3';
      const chipColor = bomba.Estado ? '#2fa88a' : '#6d7a7c';
      eventosArr.push({ nombre, chipBg, chipColor, descripcion: `Bomba: ${bomba.Nombre}`, valor: bomba.Estado ? 'ON' : 'OFF', fecha });
    }

    return eventosArr.slice(-20);
  });

  public ngOnInit(): void {
    this.aguaService.cargarDatos();
  }
}
