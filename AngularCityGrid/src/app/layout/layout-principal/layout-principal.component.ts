import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { HeaderComponent } from '../header/header.component';

@Component({
  selector: 'app-layout-principal',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, HeaderComponent],
  template: `
    <div class="flex h-screen w-screen overflow-hidden bg-fondo-app text-gray-700">
      
      <!-- Menú Lateral -->
      <app-sidebar></app-sidebar>
      
      <!-- Contenedor Derecho (Header + Contenido Principal con RouterOutlet) -->
      <div class="flex flex-col flex-1 h-screen overflow-hidden">
        
        <!-- Barra Superior -->
        <app-header></app-header>
        
        <!-- Área de Contenido Dinámico con Scroll independiente -->
        <main class="flex-1 overflow-y-auto p-8">
          <router-outlet></router-outlet>
        </main>
        
      </div>
      
    </div>
  `
})
export class LayoutPrincipalComponent {}
