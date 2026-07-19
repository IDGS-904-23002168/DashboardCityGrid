import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Tanque } from '../models/tanque.model';
import { Bomba } from '../models/bomba.model';
import { LecturaAgua } from '../models/lectura-agua.model';

export interface EstadoTanqueAgua {
  porcentajeNivel: number;
  estadoNivel: 'Nivel normal' | 'Bajo' | 'Crítico' | 'Lleno';
  sistemaRiego: 'Activo' | 'Inactivo';
  bombaAgua: 'ON' | 'OFF';
}

@Injectable({
  providedIn: 'root'
})
export class AguaService {
  private readonly _baseUrl = environment.API_URL;
  private readonly _tanques = signal<Tanque[]>([]);
  private readonly _bombas = signal<Bomba[]>([]);
  private readonly _lecturas = signal<LecturaAgua[]>([]);

  public readonly tanques = this._tanques.asReadonly();
  public readonly bombas = this._bombas.asReadonly();
  public readonly lecturas = this._lecturas.asReadonly();

  public readonly estadoTanque = computed<EstadoTanqueAgua>(() => {
    const tanque = this._tanques()[0];
    const bomba = this._bombas()[0];
    const ultimaLectura = this._lecturas()[this._lecturas().length - 1];

    if (!tanque) {
      return { porcentajeNivel: 0, estadoNivel: 'Bajo', sistemaRiego: 'Inactivo', bombaAgua: 'OFF' };
    }

    const porcentajeNivel = ultimaLectura ? Math.round(Number(ultimaLectura.NivelAgua)) : 50;

    let estadoNivel: EstadoTanqueAgua['estadoNivel'] = 'Nivel normal';
    if (porcentajeNivel >= 95) estadoNivel = 'Lleno';
    else if (porcentajeNivel <= 20) estadoNivel = 'Crítico';
    else if (porcentajeNivel <= 40) estadoNivel = 'Bajo';

    const bombaOn = bomba ? bomba.Estado : false;
    const sistemaRiego: EstadoTanqueAgua['sistemaRiego'] = bombaOn ? 'Activo' : 'Inactivo';
    const bombaAgua: EstadoTanqueAgua['bombaAgua'] = bombaOn ? 'ON' : 'OFF';

    return { porcentajeNivel, estadoNivel, sistemaRiego, bombaAgua };
  });

  constructor(private readonly _http: HttpClient) {}

  public cargarDatos(): void {
    this._http.get<Tanque[]>(`${this._baseUrl}/tanque`).subscribe({
      next: (data) => this._tanques.set(data),
      error: (err) => console.error('Error al obtener tanques:', err)
    });
    this._http.get<Bomba[]>(`${this._baseUrl}/bomba`).subscribe({
      next: (data) => this._bombas.set(data),
      error: (err) => console.error('Error al obtener bombas:', err)
    });
    this._http.get<LecturaAgua[]>(`${this._baseUrl}/lecturaagua`).subscribe({
      next: (data) => this._lecturas.set(data),
      error: (err) => console.error('Error al obtener lecturas:', err)
    });
  }
}
