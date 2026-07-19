import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { LecturaResiduo } from '../models/lectura-residuo.model';
import { LecturaAgua } from '../models/lectura-agua.model';
import { LecturaLuminaria } from '../models/lectura-luminaria.model';

@Injectable({
  providedIn: 'root'
})
export class GraficasService {
  private readonly _baseUrl = environment.API_URL;
  private readonly _lecturasResiduo = signal<LecturaResiduo[]>([]);
  private readonly _lecturasAgua = signal<LecturaAgua[]>([]);
  private readonly _lecturasLuminaria = signal<LecturaLuminaria[]>([]);

  public readonly lecturasResiduo = this._lecturasResiduo.asReadonly();
  public readonly lecturasAgua = this._lecturasAgua.asReadonly();
  public readonly lecturasLuminaria = this._lecturasLuminaria.asReadonly();

  public readonly promedioLlenado = computed(() => {
    const lecturas = this._lecturasResiduo();
    if (lecturas.length === 0) { return 0; }
    const sum = lecturas.reduce((acc, l) => acc + Number(l.NivelLlenado), 0);
    return Math.round(sum / lecturas.length);
  });

  public readonly nivelAguaPromedio = computed(() => {
    const lecturas = this._lecturasAgua();
    if (lecturas.length === 0) { return 0; }
    const sum = lecturas.reduce((acc, l) => acc + Number(l.NivelAgua), 0);
    return Math.round(sum / lecturas.length);
  });

  public readonly humedadPromedio = computed(() => {
    const lecturas = this._lecturasAgua();
    if (lecturas.length === 0) { return 0; }
    const sum = lecturas.reduce((acc, l) => acc + Number(l.NivelAgua), 0);
    const promedio = sum / lecturas.length;
    return Math.round(Math.max(0, 100 - promedio));
  });

  public readonly horasIluminacion = computed(() => {
    const lecturas = this._lecturasLuminaria();
    if (lecturas.length === 0) { return 0; }
    const horasBajas = lecturas.filter(l => l.ValorLdr < 300).length;
    return Math.round((horasBajas / lecturas.length) * 24);
  });

  constructor(private readonly _http: HttpClient) {}

  public cargarDatos(): void {
    this._http.get<LecturaResiduo[]>(`${this._baseUrl}/lecturaresiduo`).subscribe({
      next: (data) => this._lecturasResiduo.set(data),
      error: (err) => console.error('Error al obtener lecturas residuo:', err)
    });
    this._http.get<LecturaAgua[]>(`${this._baseUrl}/lecturaagua`).subscribe({
      next: (data) => this._lecturasAgua.set(data),
      error: (err) => console.error('Error al obtener lecturas agua:', err)
    });
    this._http.get<LecturaLuminaria[]>(`${this._baseUrl}/lecturaluminaria`).subscribe({
      next: (data) => this._lecturasLuminaria.set(data),
      error: (err) => console.error('Error al obtener lecturas luminaria:', err)
    });
  }
}
