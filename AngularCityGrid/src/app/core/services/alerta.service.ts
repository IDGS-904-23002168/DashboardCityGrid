import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Alerta } from '../models/alerta.model';

@Injectable({
  providedIn: 'root'
})
export class AlertaService {
  private readonly _baseUrl = environment.API_URL;
  private readonly _alertas = signal<Alerta[]>([]);

  public readonly alertas = this._alertas.asReadonly();

  public readonly alertasPendientes = computed(() => {
    return this._alertas().filter(a => a.IdEstadoAlerta !== 3);
  });

  public readonly conteoPendientes = computed(() => {
    return this.alertasPendientes().length;
  });

  constructor(private readonly _http: HttpClient) {}

  public obtenerAlertas(): void {
    this._http.get<Alerta[]>(`${this._baseUrl}/alerta`).subscribe({
      next: (data) => this._alertas.set(data),
      error: (err) => console.error('Error al obtener alertas:', err)
    });
  }
}
