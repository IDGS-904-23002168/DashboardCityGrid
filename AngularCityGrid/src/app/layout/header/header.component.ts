import { Component, inject, signal } from '@angular/core';
import { AlertaService } from '../../core/services/alerta.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
    <header class="bg-white border-b border-gray-100 px-8 py-4 flex items-center justify-between shrink-0">
      
      <!-- Lado Izquierdo: Saludo y Fecha -->
      <div>
        <h1 class="text-xl font-display font-bold text-gray-800">Bienvenido al Dashboard de CityGrid</h1>
        <p class="text-xs text-gray-400 mt-0.5">
          Última actualización: <span class="font-medium text-gray-500">{{ fechaActualizacion() }}</span>
        </p>
      </div>

      <!-- Lado Derecho: Estado, Notificaciones y Admin -->
      <div class="flex items-center gap-6">
        
        <!-- Badge de Sistemas Activos -->
        <div class="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100 text-xs font-semibold">
          <span class="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
          <span class="w-2 h-2 rounded-full bg-emerald-500 absolute"></span>
          <span class="ml-1">Sistemas activos</span>
        </div>

        <!-- Botón de Notificaciones con Campana -->
        <button class="relative p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-full transition-all duration-200 active:scale-90">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path>
          </svg>
          @if (conteoAlertas() > 0) {
            <span class="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full"></span>
          }
        </button>

        <!-- Divisor vertical -->
        <div class="h-6 w-px bg-gray-200"></div>

        <!-- Perfil de Usuario -->
        <div class="flex items-center gap-3">
          <div class="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-teal-principal/10 hover:bg-teal-principal/15 border border-teal-principal/20 transition-all duration-200 cursor-pointer">
            <div class="w-5 h-5 rounded bg-teal-principal flex items-center justify-center text-[10px] text-white font-bold">
              {{ authService.currentUser()?.Nombre?.charAt(0)?.toUpperCase() || 'U' }}
            </div>
            <span class="text-xs font-semibold text-teal-principal">{{ authService.currentUser()?.Nombre || 'Usuario' }}</span>
          </div>
        </div>

      </div>

    </header>
  `
})
export class HeaderComponent {
  private readonly alertaService = inject(AlertaService);
  protected readonly authService = inject(AuthService);

  public readonly conteoAlertas = this.alertaService.conteoPendientes;
  
  public readonly fechaActualizacion = signal('03/06/2026 — 21:35:12');
}
