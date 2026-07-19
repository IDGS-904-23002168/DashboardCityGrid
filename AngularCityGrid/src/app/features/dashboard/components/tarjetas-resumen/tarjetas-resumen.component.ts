import { Component, inject } from '@angular/core';
import { ResiduosService } from '../../../../core/services/residuos.service';
import { AguaService } from '../../../../core/services/agua.service';
import { AlumbradoService } from '../../../../core/services/alumbrado.service';
import { AlertaService } from '../../../../core/services/alerta.service';

@Component({
  selector: 'app-tarjetas-resumen',
  standalone: true,
  template: `
    <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      
      <!-- Card 1: Contenedores -->
      <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
        <div class="flex items-center justify-between">
          <span class="text-xs font-bold text-gray-400 uppercase tracking-wider">Contenedores</span>
          <div class="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500">
            <!-- Icono reciclaje / contenedor -->
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 8H19M9 11l3 3L22 4"></path>
            </svg>
          </div>
        </div>
        <div class="mt-4">
          <h3 class="text-3xl font-display font-bold text-gray-800">
            {{ conteoResiduos().enLinea }} / {{ conteoResiduos().total }}
          </h3>
          <p class="text-xs font-semibold text-emerald-600 mt-2 flex items-center gap-1">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            Todos en línea
          </p>
        </div>
      </div>

      <!-- Card 2: Nivel del Tanque -->
      <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
        <div class="flex items-center justify-between">
          <span class="text-xs font-bold text-gray-400 uppercase tracking-wider">Nivel del Tanque</span>
          <div class="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
            <!-- Icono gota agua -->
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
            </svg>
          </div>
        </div>
        <div class="mt-4">
          <h3 class="text-3xl font-display font-bold text-gray-800">
            {{ tanque().porcentajeNivel }}%
          </h3>
          <p class="text-xs font-semibold text-emerald-600 mt-2 flex items-center gap-1">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            {{ tanque().estadoNivel }}
          </p>
        </div>
      </div>

      <!-- Card 3: Alumbrado -->
      <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
        <div class="flex items-center justify-between">
          <span class="text-xs font-bold text-gray-400 uppercase tracking-wider">Alumbrado</span>
          <div class="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center text-amber-500">
            <!-- Icono bombilla -->
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
            </svg>
          </div>
        </div>
        <div class="mt-4">
          <h3 class="text-3xl font-display font-bold text-gray-800">
            {{ alumbrado().encendido ? 'ON' : 'OFF' }}
          </h3>
          <p class="text-xs font-semibold text-blue-600 mt-2 flex items-center gap-1">
            <span class="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
            {{ alumbrado().modo }}
          </p>
        </div>
      </div>

      <!-- Card 4: Alertas Activas -->
      <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
        <div class="flex items-center justify-between">
          <span class="text-xs font-bold text-gray-400 uppercase tracking-wider">Alertas Activas</span>
          <div class="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-red-500">
            <!-- Icono alerta / triangulo -->
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
            </svg>
          </div>
        </div>
        <div class="mt-4">
          <h3 class="text-3xl font-display font-bold text-gray-800">
            {{ conteoAlertas() }}
          </h3>
          <p class="text-xs font-semibold text-red-600 mt-2 flex items-center gap-1">
            <span class="w-1.5 h-1.5 rounded-full bg-red-500"></span>
            Requieren atención
          </p>
        </div>
      </div>

    </div>
  `
})
export class TarjetasResumenComponent {
  private readonly residuosService = inject(ResiduosService);
  private readonly aguaService = inject(AguaService);
  private readonly alumbradoService = inject(AlumbradoService);
  private readonly alertaService = inject(AlertaService);

  public readonly conteoResiduos = this.residuosService.conteoContenedores;
  public readonly tanque = this.aguaService.estadoTanque;
  public readonly alumbrado = this.alumbradoService.estadoAlumbrado;
  public readonly conteoAlertas = this.alertaService.conteoPendientes;
}
