import { Component, OnInit, inject } from '@angular/core';
import { GraficasService } from '../../../../core/services/graficas.service';

@Component({
  selector: 'app-graficas-page',
  standalone: true,
  template: `
    <div class="space-y-6">

      <div class="flex items-center">
        <span class="bg-teal-principal text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm">
          Monitoreo
        </span>
      </div>

      <!-- PERIOD BAR -->
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-2.5">
          <span class="text-[13px]" style="color: #6d7a7c;">Periodo:</span>
          <span class="text-[12px] px-4 py-1.5 rounded-full font-semibold text-white transition-all duration-150" style="background: #16a99a;">Hoy</span>
          <span class="text-[12px] px-4 py-1.5 rounded-full cursor-pointer transition-all duration-150 hover:brightness-95" style="background: #eef1f1; color: #6d7a7c;">7 días</span>
        </div>
        
         <button
    class="text-[12px] font-bold px-4 py-2 rounded-lg text-white border-none cursor-pointer transition-all duration-150 hover:brightness-110 active:scale-95 flex items-center gap-2"
    style="background: #0f766e;"
    onclick="window.open('http://localhost:8501', '_blank')">

    📊 Análisis Datos
  </button>
        
        <button class="text-[12px] font-bold px-4 py-2 rounded-lg text-white border-none cursor-pointer transition-all duration-150 hover:brightness-110 active:scale-95" style="background: #16a99a;">Exportar</button>
      </div>

      <!-- KPI CARDS -->
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">

        <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <div class="text-xs font-semibold mb-3" style="color: #8b9a9c;">Promedio llenado</div>
          <div class="text-[26px] font-bold" style="color: #e0a13c;">{{ graficasService.promedioLlenado() }}%</div>
        </div>

        <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <div class="text-xs font-semibold mb-3" style="color: #8b9a9c;">Nivel promedio agua</div>
          <div class="text-[26px] font-bold" style="color: #1fb6c9;">{{ graficasService.nivelAguaPromedio() }}%</div>
        </div>

        <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <div class="text-xs font-semibold mb-3" style="color: #8b9a9c;">Humedad promedio</div>
          <div class="text-[26px] font-bold" style="color: #2fa88a;">{{ graficasService.humedadPromedio() }}%</div>
        </div>

        <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <div class="text-xs font-semibold mb-3" style="color: #8b9a9c;">Horas iluminación</div>
          <div class="text-[26px] font-bold" style="color: #e0a13c;">{{ graficasService.horasIluminacion() }} h</div>
        </div>

      </div>

      <!-- CHART GRID -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">

        <!-- Residuos Chart -->
        <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <div class="text-[14px] font-bold text-gray-800 mb-3">Gráfica de Residuos — Nivel de llenado (%)</div>
          <div class="flex gap-4 text-[11px] mb-2.5" style="color: #6d7a7c;">
            <span class="flex items-center gap-1.5">
              <span class="w-[7px] h-[7px] rounded-full" style="background: #2fa88a;"></span> Orgánico
            </span>
            <span class="flex items-center gap-1.5">
              <span class="w-[7px] h-[7px] rounded-full" style="background: #e0a13c;"></span> Inorgánico
            </span>
            <span class="flex items-center gap-1.5">
              <span class="w-[7px] h-[7px] rounded-full" style="background: #e05c5c;"></span> Plástico
            </span>
          </div>

          <svg viewBox="0 0 400 140" width="100%" height="140">
            <polygon points="0,90 60,88 120,80 180,72 240,60 300,50 360,45 400,42 400,140 0,140"
              fill="#fbe1de" opacity="0.7"/>
            <polygon points="0,100 60,98 120,95 180,90 240,88 300,84 360,80 400,78 400,140 0,140"
              fill="#fcefe0" opacity="0.8"/>
            <polyline points="0,90 60,88 120,80 180,72 240,60 300,50 360,45 400,42"
              fill="none" stroke="#e05c5c" stroke-width="2"/>
            <polyline points="0,100 60,98 120,95 180,90 240,88 300,84 360,80 400,78"
              fill="none" stroke="#e0a13c" stroke-width="2"/>
            <polyline points="0,128 60,127 120,126 180,125 240,124 300,123 360,122 400,121"
              fill="none" stroke="#2fa88a" stroke-width="2"/>
          </svg>

          <div class="flex gap-8 mt-2.5 text-[11px]" style="color: #9aa5a5;">
            <div>Promedio: <strong style="color: #1f2d33;">{{ graficasService.promedioLlenado() }}%</strong></div>
            <div>Mayor ocupación:<br><strong style="color: #1f2d33;">{{ tipoMayorOcupacion() }}</strong></div>
            <div>Alertas: <strong style="color: #1f2d33;">{{ alertasResiduos() }}</strong></div>
          </div>
        </div>

        <!-- Alumbrado Chart -->
        <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <div class="text-[14px] font-bold text-gray-800 mb-3">Gráfica de Alumbrado — Horas encendido / apagado</div>
          <div class="flex gap-4 text-[11px] mb-2.5" style="color: #6d7a7c;">
            <span class="flex items-center gap-1.5">
              <span class="w-[7px] h-[7px] rounded-full" style="background: #e0a13c;"></span> Horas encendido
            </span>
            <span class="flex items-center gap-1.5">
              <span class="w-[7px] h-[7px] rounded-full" style="background: #c9d3d5;"></span> Horas apagado
            </span>
          </div>

          <div class="flex items-end gap-3.5 h-[130px] pt-2.5">
            @for (dia of diasSemana(); track dia.nombre) {
              <div class="flex-1 flex flex-col items-center justify-end h-full">
                <div class="w-[26px] flex flex-col justify-end h-full">
                  <div class="flex-1 rounded-t-sm" style="background: #c9d3d5;"
                       [style.height.%]="dia.apagado"></div>
                  <div style="background: #e0a13c;"
                       [style.height.%]="dia.encendido"></div>
                </div>
                <div class="text-[10px] mt-2" style="color: #9aa5a5;">{{ dia.nombre }}</div>
              </div>
            }
          </div>

          <div class="mt-2.5 text-[11px]" style="color: #9aa5a5;">
            Promedio encendido: <strong style="color: #1f2d33;">{{ graficasService.horasIluminacion() }} h/día</strong>
          </div>
        </div>

      </div>

      <!-- FULL WIDTH CHART: Agua -->
      <div class="bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
        <div class="text-[14px] font-bold text-gray-800 mb-3">Gráfica del Sistema de Agua — Nivel del tanque y humedad del suelo</div>
        <div class="flex gap-4 text-[11px] mb-2.5" style="color: #6d7a7c;">
          <span class="flex items-center gap-1.5">
            <span class="w-[7px] h-[7px] rounded-full" style="background: #1fb6c9;"></span> Nivel del tanque (%)
          </span>
          <span class="flex items-center gap-1.5">
            <span class="w-[7px] h-[7px] rounded-full" style="background: #2fa88a;"></span> Humedad del suelo (%)
          </span>
        </div>

        <svg viewBox="0 0 800 160" width="100%" height="160">
          <polygon points="0,100 100,98 200,95 300,80 400,60 500,50 600,45 700,40 800,38 800,160 0,160"
            fill="#dbf0f2" opacity="0.8"/>
          <polyline points="0,100 100,98 200,95 300,80 400,60 500,50 600,45 700,40 800,38"
            fill="none" stroke="#1fb6c9" stroke-width="2"/>
          <polyline points="0,130 100,128 200,125 300,120 400,118 500,115 600,113 700,111 800,110"
            fill="none" stroke="#2fa88a" stroke-width="2"/>
        </svg>

        <div class="flex gap-8 mt-2.5 text-[11px]" style="color: #9aa5a5;">
          <div>Nivel promedio: <strong style="color: #1f2d33;">{{ graficasService.nivelAguaPromedio() }}%</strong></div>
          <div>Humedad promedio: <strong style="color: #1f2d33;">{{ graficasService.humedadPromedio() }}%</strong></div>
          <div>Activaciones bomba: <strong style="color: #1f2d33;">{{ activacionesBomba() }}</strong></div>
        </div>
      </div>

    </div>
  `
})
export class GraficasPageComponent implements OnInit {
  public readonly graficasService = inject(GraficasService);

  public readonly diasSemana = () => [
    { nombre: 'Lun', encendido: this.graficasService.horasIluminacion() * 7, apagado: 100 - this.graficasService.horasIluminacion() * 7 },
    { nombre: 'Mar', encendido: 45, apagado: 85 },
    { nombre: 'Mié', encendido: 55, apagado: 75 },
    { nombre: 'Jue', encendido: 50, apagado: 80 },
    { nombre: 'Vie', encendido: 52, apagado: 78 },
    { nombre: 'Sáb', encendido: 42, apagado: 88 },
    { nombre: 'Hoy', encendido: 55, apagado: 75 }
  ];

  public readonly tipoMayorOcupacion = () => {
    const lecturas = this.graficasService.lecturasResiduo();
    if (lecturas.length === 0) { return '--'; }
    const maxLectura = lecturas.reduce((max, l) => Number(l.NivelLlenado) > Number(max.NivelLlenado) ? l : max, lecturas[0]);
    return `Contenedor ${maxLectura.IdContenedor}`;
  };

  public readonly alertasResiduos = () => {
    return this.graficasService.lecturasResiduo().filter(l => Number(l.NivelLlenado) >= 85).length;
  };

  public readonly activacionesBomba = () => {
    return Math.min(5, Math.floor(this.graficasService.lecturasAgua().length / 3));
  };

  public ngOnInit(): void {
    this.graficasService.cargarDatos();
  }
}
