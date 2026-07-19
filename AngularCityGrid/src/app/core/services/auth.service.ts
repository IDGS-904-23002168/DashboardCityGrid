import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Usuario } from '../models/usuario.model';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly _baseUrl = environment.API_URL;
  private readonly _currentUser = signal<Usuario | null>(null);
  public readonly currentUser = this._currentUser.asReadonly();
  public readonly isAuthenticated = computed(() => this._currentUser() !== null);

  constructor(private readonly _http: HttpClient) {
    const stored = localStorage.getItem('currentUser');
    if (stored) {
      try {
        this._currentUser.set(JSON.parse(stored));
      } catch {
        localStorage.removeItem('currentUser');
      }
    }
  }

  public async login(correo: string, password: string): Promise<Usuario> {
    const usuarios = await firstValueFrom(
      this._http.get<Usuario[]>(`${this._baseUrl}/usuario`)
    );

    const user = usuarios.find(u => u.Correo.toLowerCase() === correo.toLowerCase().trim());
    if (!user) throw new Error('Credenciales inválidas');
    if (!user.Estado) throw new Error('Cuenta desactivada');

    const valid = await this.verifyPassword(password, user.PasswordHash);
    if (!valid) throw new Error('Credenciales inválidas');

    this._currentUser.set(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
    return user;
  }

  public logout(): void {
    this._currentUser.set(null);
    localStorage.removeItem('currentUser');
  }

  private async verifyPassword(password: string, storedHash: string): Promise<boolean> {
    const hashBytes = this.base64ToBytes(storedHash);
    const salt = hashBytes.slice(0, 16);
    const storedKey = hashBytes.slice(16, 36);

    const encoder = new TextEncoder();
    const keyMaterial = await crypto.subtle.importKey(
      'raw',
      encoder.encode(password),
      'PBKDF2',
      false,
      ['deriveBits']
    );

    const derivedBits = await crypto.subtle.deriveBits(
      {
        name: 'PBKDF2',
        salt,
        iterations: 100000,
        hash: 'SHA-256'
      },
      keyMaterial,
      160
    );

    const derivedArray = new Uint8Array(derivedBits);
    for (let i = 0; i < 20; i++) {
      if (storedKey[i] !== derivedArray[i]) return false;
    }
    return true;
  }

  private base64ToBytes(base64: string): Uint8Array {
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }
}
