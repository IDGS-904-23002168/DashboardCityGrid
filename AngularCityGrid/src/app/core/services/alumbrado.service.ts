import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Luminaria } from '../models/luminaria.model';
import { LecturaLuminaria } from '../models/lectura-luminaria.model';

export interface EstadoAlumbrado {
  encendido: boolean;
  nivelLDR: string;
  modo: string;
}

@Injectable({
  providedIn: 'root'
})
export class AlumbradoService {
  private readonly _baseUrl = environment.API_URL;
  private readonly _luminarias = signal<Luminaria[]>([]);
  private readonly _lecturas = signal<LecturaLuminaria[]>([]);

  public readonly luminarias = this._luminarias.asReadonly();
  public readonly lecturas = this._lecturas.asReadonly();

  public readonly estadoAlumbrado = computed<EstadoAlumbrado>(() => {
    const ultimaLectura = this._lecturas()[this._lecturas().length - 1];
    const luminariasEncendidas = this._luminarias().filter(l => !l.Estado).length;

    const valorLdr = ultimaLectura ? ultimaLectura.ValorLdr : 500;
    const encendido = luminariasEncendidas > 0 || valorLdr < 300;

    let nivelLDR: string;
    if (valorLdr >= 700) nivelLDR = 'Alto';
    else if (valorLdr >= 300) nivelLDR = 'Medio';
    else nivelLDR = 'Bajo';

    return {
      encendido,
      nivelLDR,
      modo: 'Automático'
    };
  });

  constructor(private readonly _http: HttpClient) {}

  public cargarDatos(): void {
    this._http.get<Luminaria[]>(`${this._baseUrl}/luminaria`).subscribe({
      next: (data) => this._luminarias.set(data),
      error: (err) => console.error('Error al obtener luminarias:', err)
    });
    this._http.get<LecturaLuminaria[]>(`${this._baseUrl}/lecturaluminaria`).subscribe({
      next: (data) => this._lecturas.set(data),
      error: (err) => console.error('Error al obtener lecturas de luminaria:', err)
    });
  }
}
