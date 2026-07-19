import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, catchError, throwError, finalize, from } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Usuario } from '../models/usuario.model';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {
  private readonly _baseUrl = environment.API_URL;
  private readonly _usuarios = signal<Usuario[]>([]);
  private readonly _loading = signal(false);

  public readonly usuarios = this._usuarios.asReadonly();
  public readonly loading = this._loading.asReadonly();

  constructor(private readonly _http: HttpClient) {}

  public obtenerUsuarios(): void {
    this._loading.set(true);
    this._http.get<Usuario[]>(`${this._baseUrl}/usuario`).pipe(
      finalize(() => this._loading.set(false))
    ).subscribe({
      next: (data) => this._usuarios.set(data),
      error: (err) => console.error('Error al obtener usuarios:', err)
    });
  }

  public crearUsuario(usuario: {
    Nombre: string;
    Correo: string;
    PasswordHash: string;
    IdRol?: number;
    Estado?: boolean;
  }): Observable<Usuario> {
    this._loading.set(true);
    const payload = {
      IdRol: 1,
      Nombre: usuario.Nombre,
      Correo: usuario.Correo,
      PasswordHash: usuario.PasswordHash,
      Estado: usuario.Estado ?? true,
      FechaRegistro: new Date().toISOString()
    };
    return this._http.post<Usuario>(`${this._baseUrl}/usuario`, payload).pipe(
      tap(() => this.obtenerUsuarios()),
      catchError((err) => {
        console.error('Error al crear usuario:', err);
        if (err.error?.ModelState) {
          const msgs = Object.values(err.error.ModelState).flat();
          return throwError(() => new Error(msgs.join('. ') || 'Error al crear usuario'));
        }
        return throwError(() => new Error('Error al crear usuario'));
      }),
      finalize(() => this._loading.set(false))
    );
  }

  public actualizarUsuario(
    id: number,
    datos: {
      nombre?: string;
      correo?: string;
      passwordhash?: string;
      estado?: boolean;
    }
  ): Observable<Usuario> {
    this._loading.set(true);
    const payload: Record<string, unknown> = {};
    if (datos.nombre !== undefined) payload['nombre'] = datos.nombre;
    if (datos.correo !== undefined) payload['correo'] = datos.correo;
    if (datos.passwordhash !== undefined) payload['passwordhash'] = datos.passwordhash;
    if (datos.estado !== undefined) payload['estado'] = datos.estado;
    return this._http.put<Usuario>(`${this._baseUrl}/usuario/${id}`, payload).pipe(
      tap(() => this.obtenerUsuarios()),
      catchError((err) => {
        console.error('Error al actualizar usuario:', err);
        if (err.error) {
          const msg = typeof err.error === 'string' ? err.error : err.error.message || 'Error al actualizar usuario';
          return throwError(() => new Error(msg));
        }
        return throwError(() => new Error('Error al actualizar usuario'));
      }),
      finalize(() => this._loading.set(false))
    );
  }

  public async hashPassword(password: string): Promise<string> {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const encoder = new TextEncoder();
    const keyMaterial = await crypto.subtle.importKey(
      'raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits']
    );
    const derivedBits = await crypto.subtle.deriveBits(
      { name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' },
      keyMaterial, 160
    );
    const hashBytes = new Uint8Array(36);
    hashBytes.set(salt, 0);
    hashBytes.set(new Uint8Array(derivedBits), 16);
    return btoa(String.fromCharCode(...hashBytes));
  }

  public eliminarUsuario(id: number): Observable<void> {
    this._loading.set(true);
    return this._http.delete<void>(`${this._baseUrl}/usuario/${id}`).pipe(
      tap(() => this.obtenerUsuarios()),
      catchError((err) => {
        console.error('Error al desactivar usuario:', err);
        return throwError(() => new Error('Error al desactivar usuario'));
      }),
      finalize(() => this._loading.set(false))
    );
  }
}
