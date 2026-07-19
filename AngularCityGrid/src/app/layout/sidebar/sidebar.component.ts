import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { AlertaService } from '../../core/services/alerta.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <aside class="w-64 bg-oscuro-sidebar text-white flex flex-col justify-between h-screen border-r border-oscuro-sidebar-hover shrink-0">
      
      <!-- Sección Superior: Logo y Título -->
      <div class="p-6">
        <div class="flex items-center gap-3 mb-8">
          <!-- Icono SVG de CityGrid (Rejilla de Ciudad / Hoja Inteligente) -->
          <svg class="w-8 h-8 text-teal-principal" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v18m9-9H3M5.318 7.07l13.364 9.86m-13.364 0l13.364-9.86M9 9h6v6H9V9z"></path>
          </svg>
          <div>
            <h1 class="font-display font-bold text-lg tracking-wide leading-tight">CityGrid</h1>
            <p class="text-xs text-texto-sidebar-mute font-medium">Ciudad Inteligente</p>
          </div>
        </div>

        <!-- Navegación -->
        <nav class="space-y-6">
          
          <!-- PRINCIPAL -->
          <div>
            <span class="text-[10px] font-bold text-texto-sidebar-mute tracking-widest uppercase block mb-3 px-3">Principal</span>
            <ul class="space-y-1">
              <li>
                <a routerLink="/dashboard" routerLinkActive="bg-teal-principal text-white font-medium" [routerLinkActiveOptions]="{exact: true}"
                   class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-texto-sidebar-mute hover:bg-oscuro-sidebar-hover hover:text-white transition-all duration-200 active:scale-[0.98]">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4zM14 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2v-4z"></path>
                  </svg>
                  Dashboard General
                </a>
              </li>
            </ul>
          </div>

          <!-- MÓDULOS -->
          <div>
            <span class="text-[10px] font-bold text-texto-sidebar-mute tracking-widest uppercase block mb-3 px-3">Módulos</span>
            <ul class="space-y-1">
              <li>
                <a routerLink="/residuos" routerLinkActive="bg-teal-principal text-white font-medium"
                   class="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm text-texto-sidebar-mute hover:bg-oscuro-sidebar-hover hover:text-white transition-all duration-200">
                  <div class="flex items-center gap-3">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 8H19M9 11l3 3L22 4"></path>
                    </svg>
                    Gestión de Residuos
                  </div>
                  <span class="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">1</span>
                </a>
              </li>
              <li>
                <a routerLink="/alumbrado" routerLinkActive="bg-teal-principal text-white font-medium"
                   class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-texto-sidebar-mute hover:bg-oscuro-sidebar-hover hover:text-white transition-all duration-200 active:scale-[0.98]">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                  </svg>
                  Alumbrado Inteligente
                </a>
              </li>
              <li>
                <a routerLink="/agua" routerLinkActive="bg-teal-principal text-white font-medium"
                   class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-texto-sidebar-mute hover:bg-oscuro-sidebar-hover hover:text-white transition-all duration-200 active:scale-[0.98]">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
                  </svg>
                  Sistema de Agua
                </a>
              </li>
            </ul>
          </div>

          <!-- MONITOREO -->
          <div>
            <span class="text-[10px] font-bold text-texto-sidebar-mute tracking-widest uppercase block mb-3 px-3">Monitoreo</span>
            <ul class="space-y-1">
              <li>
                <a routerLink="/alertas" routerLinkActive="bg-teal-principal text-white font-medium"
                   class="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm text-texto-sidebar-mute hover:bg-oscuro-sidebar-hover hover:text-white transition-all duration-200">
                  <div class="flex items-center gap-3">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                    </svg>
                    Centro de Alertas
                  </div>
                  @if (conteoAlertas() > 0) {
                    <span class="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">{{ conteoAlertas() }}</span>
                  }
                </a>
              </li>
              <li>
                <a routerLink="/mantenimiento" routerLinkActive="bg-teal-principal text-white font-medium"
                   class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-texto-sidebar-mute hover:bg-oscuro-sidebar-hover hover:text-white transition-all duration-200 active:scale-[0.98]">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                    <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  </svg>
                  Módulo de Mantenimiento
                </a>
              </li>
              <li>
                <a routerLink="/graficas" routerLinkActive="bg-teal-principal text-white font-medium"
                   class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-texto-sidebar-mute hover:bg-oscuro-sidebar-hover hover:text-white transition-all duration-200 active:scale-[0.98]">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                  </svg>
                  Gráficas y Estadísticas
                </a>
              </li>
              <li>
                <a routerLink="/dispositivos" routerLinkActive="bg-teal-principal text-white font-medium"
                   class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-texto-sidebar-mute hover:bg-oscuro-sidebar-hover hover:text-white transition-all duration-200 active:scale-[0.98]">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 009 11.571V11a4 4 0 118 0v.571c0 2.222.75 4.31 2.019 6.002l.06.08a13.917 13.917 0 00-2.752 9.57M9 11.571a12.086 12.086 0 012.752-9.57M9 11.571c-2.752 9.57-2.752 9.57 0 0z"></path>
                  </svg>
                  Estado Dispositivos IoT
                </a>
              </li>
            </ul>
          </div>

          <!-- ADMINISTRACIÓN -->
          <div>
            <span class="text-[10px] font-bold text-texto-sidebar-mute tracking-widest uppercase block mb-3 px-3">Administración</span>
            <ul class="space-y-1">
              <li>
                <a routerLink="/usuarios" routerLinkActive="bg-teal-principal text-white font-medium"
                   class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-texto-sidebar-mute hover:bg-oscuro-sidebar-hover hover:text-white transition-all duration-200 active:scale-[0.98]">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  </svg>
                  Gestión de Usuarios
                </a>
              </li>
            </ul>
          </div>

        </nav>
      </div>

      <!-- Sección Inferior: Perfil del Usuario -->
      <div class="p-4 border-t border-oscuro-sidebar-hover bg-[#071317]">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-lg bg-teal-principal/20 border border-teal-principal/40 flex items-center justify-center text-teal-principal font-bold text-sm">
            {{ authService.currentUser()?.Nombre?.charAt(0)?.toUpperCase() || 'U' }}
          </div>
          <div class="truncate flex-1">
            <h2 class="text-xs font-semibold text-gray-200 leading-tight truncate">{{ authService.currentUser()?.Nombre || 'Usuario' }}</h2>
            <p class="text-[10px] text-texto-sidebar-mute truncate">{{ authService.currentUser()?.Correo || '' }}</p>
          </div>
        </div>
        <button (click)="cerrarSesion()"
                class="mt-2 w-full text-[11px] font-semibold py-1.5 rounded-lg transition-all duration-150 hover:brightness-110 active:scale-95"
                style="color: #e05c5c; background: rgba(224, 92, 92, 0.1);">
          Cerrar sesión
        </button>
      </div>

    </aside>
  `
})
export class SidebarComponent {
  private readonly alertaService = inject(AlertaService);
  private readonly router = inject(Router);
  protected readonly authService = inject(AuthService);
  
  public readonly conteoAlertas = this.alertaService.conteoPendientes;

  protected cerrarSesion(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
