import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Contenedor } from '../models/contenedor.model';
import { LecturaResiduo } from '../models/lectura-residuo.model';

export interface ContenedorResiduos {
  id: string;
  tipo: string;
  identificador: string;
  capacidadL: number;
  nivelL: number;
  porcentaje: number;
  estado: string;
  colorClase: string;
}

const TIPOS_RESIDUO: Record<number, string> = {
  1: 'Orgánico',
  2: 'Inorgánico',
  3: 'Plástico',
  4: 'Papel',
  5: 'Vidrio'
};

@Injectable({
  providedIn: 'root'
})
export class ResiduosService {
  private readonly _baseUrl = environment.API_URL;
  private readonly _contenedores = signal<Contenedor[]>([]);
  private readonly _lecturas = signal<LecturaResiduo[]>([]);

  public readonly contenedores = computed<ContenedorResiduos[]>(() => {
    return this._calcularContenedores();
  });

  public readonly conteoContenedores = computed(() => {
    const arr = this._calcularContenedores();
    const enLinea = arr.filter(c => c.estado !== 'Lleno').length;
    return { total: arr.length, enLinea };
  });

  private _calcularContenedores(): ContenedorResiduos[] {
    return this._contenedores().map(c => {
      const lecturasContenedor = this._lecturas().filter(l => l.IdContenedor === c.IdContenedor);
      const ultimaLectura = lecturasContenedor[lecturasContenedor.length - 1];

      const nivelL = ultimaLectura ? Math.round(Number(ultimaLectura.NivelLlenado) * c.CapacidadLitros / 100) : 0;
      const porcentaje = ultimaLectura ? Math.round(Number(ultimaLectura.NivelLlenado)) : 0;

      let estado: string;
      let colorClase: string;
      if (porcentaje >= 85) {
        estado = 'Lleno';
        colorClase = 'bg-red-500';
      } else if (porcentaje >= 40) {
        estado = 'Medio';
        colorClase = 'bg-amber-500';
      } else {
        estado = 'Vacío';
        colorClase = 'bg-emerald-500';
      }

      return {
        id: String(c.IdContenedor),
        tipo: TIPOS_RESIDUO[c.IdTipoResiduo] ?? `Tipo ${c.IdTipoResiduo}`,
        identificador: c.Nombre,
        capacidadL: Math.round(Number(c.CapacidadLitros)),
        nivelL,
        porcentaje,
        estado,
        colorClase
      };
    });
  }

  constructor(private readonly _http: HttpClient) {}

  public conteoResiduos = this.conteoContenedores;

  public cargarDatos(): void {
    this._http.get<Contenedor[]>(`${this._baseUrl}/contenedor`).subscribe({
      next: (data) => this._contenedores.set(data),
      error: (err) => console.error('Error al obtener contenedores:', err)
    });
    this._http.get<LecturaResiduo[]>(`${this._baseUrl}/lecturaresiduo`).subscribe({
      next: (data) => this._lecturas.set(data),
      error: (err) => console.error('Error al obtener lecturas de residuos:', err)
    });
  }
}
