import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Mantenimiento } from '../models/mantenimiento.model';
import { Componente } from '../models/componente.model';

@Injectable({
  providedIn: 'root'
})
export class MantenimientoService {
  private readonly _baseUrl = environment.API_URL;
  private readonly _mantenimientos = signal<Mantenimiento[]>([]);
  private readonly _componentes = signal<Componente[]>([]);

  public readonly mantenimientos = this._mantenimientos.asReadonly();
  public readonly componentes = this._componentes.asReadonly();

  constructor(private readonly _http: HttpClient) {}

  public cargarDatos(): void {
    this._http.get<Mantenimiento[]>(`${this._baseUrl}/mantenimiento`).subscribe({
      next: (data) => this._mantenimientos.set(data),
      error: (err) => console.error('Error al obtener mantenimientos:', err)
    });
    this._http.get<Componente[]>(`${this._baseUrl}/componente`).subscribe({
      next: (data) => this._componentes.set(data),
      error: (err) => console.error('Error al obtener componentes:', err)
    });
  }
}
