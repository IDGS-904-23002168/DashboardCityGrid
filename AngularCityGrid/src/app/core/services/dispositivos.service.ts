import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Componente } from '../models/componente.model';
import { Luminaria } from '../models/luminaria.model';

@Injectable({
  providedIn: 'root'
})
export class DispositivosService {
  private readonly _baseUrl = environment.API_URL;
  private readonly _componentes = signal<Componente[]>([]);
  private readonly _luminarias = signal<Luminaria[]>([]);

  public readonly componentes = this._componentes.asReadonly();
  public readonly luminarias = this._luminarias.asReadonly();

  public readonly dispositivos = computed(() => {
    const result: Array<{ nombre: string; tipo: string; estado: string }> = [];

    for (const c of this._componentes()) {
      result.push({ nombre: c.Nombre, tipo: 'Componente', estado: 'Conectado' });
    }
    for (const l of this._luminarias()) {
      result.push({ nombre: l.Nombre, tipo: 'Luminaria', estado: l.Estado ? 'Conectado' : 'Desconectado' });
    }

    return result;
  });

  constructor(private readonly _http: HttpClient) {}

  public cargarDatos(): void {
    this._http.get<Componente[]>(`${this._baseUrl}/componente`).subscribe({
      next: (data) => this._componentes.set(data),
      error: (err) => console.error('Error al obtener componentes:', err)
    });
    this._http.get<Luminaria[]>(`${this._baseUrl}/luminaria`).subscribe({
      next: (data) => this._luminarias.set(data),
      error: (err) => console.error('Error al obtener luminarias:', err)
    });
  }
}
