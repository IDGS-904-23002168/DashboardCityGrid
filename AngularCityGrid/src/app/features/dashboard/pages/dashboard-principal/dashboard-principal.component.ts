import { Component } from '@angular/core';
import { TarjetasResumenComponent } from '../../components/tarjetas-resumen/tarjetas-resumen.component';
import { ResumenResiduosComponent } from '../../components/resumen-residuos/resumen-residuos.component';
import { NivelAguaWidgetComponent } from '../../components/nivel-agua-widget/nivel-agua-widget.component';
import { EstadoAlumbradoWidgetComponent } from '../../components/estado-alumbrado-widget/estado-alumbrado-widget.component';
import { ListaAlertasWidgetComponent } from '../../components/lista-alertas-widget/lista-alertas-widget.component';

@Component({
  selector: 'app-dashboard-principal',
  standalone: true,
  imports: [
    TarjetasResumenComponent,
    ResumenResiduosComponent,
    NivelAguaWidgetComponent,
    EstadoAlumbradoWidgetComponent,
    ListaAlertasWidgetComponent
  ],
  template: `
    <div class="space-y-6">
      
      <!-- Fila de Encabezado Corto de Sección -->
      <div class="flex items-center">
        <span class="bg-teal-principal text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm">
          Dashboard
        </span>
      </div>

      <!-- Tarjetas Resumen de Métricas (Contenedores, Agua, Luces, Alertas) -->
      <app-tarjetas-resumen></app-tarjetas-resumen>

      <!-- Cuadrícula Central: Residuos (Izquierda) + Agua y Alumbrado (Derecha) -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        
        <!-- Resumen de Residuos (Ocupa 2/3 columnas en pantallas grandes) -->
        <div class="lg:col-span-2">
          <app-resumen-residuos></app-resumen-residuos>
        </div>
        
        <!-- Stack Vertical: Agua + Alumbrado (Ocupa 1/3 columna) -->
        <div class="flex flex-col gap-6">
          <div class="flex-1">
            <app-nivel-agua-widget></app-nivel-agua-widget>
          </div>
          <div class="flex-1">
            <app-estado-alumbrado-widget></app-estado-alumbrado-widget>
          </div>
        </div>

      </div>

      <!-- Feed de Alertas Activas en la Base -->
      <app-lista-alertas-widget></app-lista-alertas-widget>

    </div>
  `
})
export class DashboardPrincipalComponent {}
