import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UsuarioService } from '../../../../core/services/usuario.service';
import { Usuario } from '../../../../core/models/usuario.model';

@Component({
  selector: 'app-usuarios-page',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="space-y-6">

      <!-- Notificaciones -->
      @if (mensaje()) {
        <div class="flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium"
             [class.bg-green-50]="mensajeTipo() === 'exito'"
             [class.text-green-700]="mensajeTipo() === 'exito'"
             [class.border]="mensajeTipo() === 'exito'"
             [class.border-green-200]="mensajeTipo() === 'exito'"
             [class.bg-red-50]="mensajeTipo() === 'error'"
             [class.text-red-600]="mensajeTipo() === 'error'"
             [class.border]="mensajeTipo() === 'error'"
             [class.border-red-200]="mensajeTipo() === 'error'">
          <span>{{ mensaje() }}</span>
          <button (click)="mensaje.set(null)" class="text-current opacity-60 hover:opacity-100 text-lg leading-none">&times;</button>
        </div>
      }

      <div class="flex items-center justify-between">
        <span class="bg-teal-principal text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm">
          Administración
        </span>
        @if (usuarioService.loading()) {
          <span class="text-xs text-gray-400">Cargando...</span>
        }
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-5 gap-4">

        <!-- LEFT: USER TABLE -->
        <div class="lg:col-span-3 bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">

          <input type="text" [(ngModel)]="searchTerm" placeholder="Buscar por nombre o correo..."
                 class="w-full px-3.5 py-2.5 rounded-lg border text-[13px] mb-4 transition-all duration-200 focus:ring-2 focus:ring-teal-200 focus:border-teal-principal"
                 style="border-color: #e6e9ea; background: #fafbfb; color: #6d7a7c;">

          <div class="overflow-x-auto">
            <table class="w-full text-[12px] border-collapse">
              <thead>
                <tr>
                  <th class="text-left text-[11px] font-semibold pb-2 border-b border-gray-100" style="color: #9aa5a5;">Nombre completo</th>
                  <th class="text-left text-[11px] font-semibold pb-2 border-b border-gray-100" style="color: #9aa5a5;">Correo electrónico</th>
                  <th class="text-left text-[11px] font-semibold pb-2 border-b border-gray-100" style="color: #9aa5a5;">Estado</th>
                  <th class="text-left text-[11px] font-semibold pb-2 border-b border-gray-100" style="color: #9aa5a5;">Acciones</th>
                </tr>
              </thead>
              <tbody>
                @for (u of filteredUsuarios(); track u.IdUsuario) {
                  <tr class="transition-colors duration-150 hover:bg-gray-50/50">
                    <td class="py-3 border-b border-gray-50 text-gray-700 font-bold">{{ u.Nombre }}</td>
                    <td class="py-3 border-b border-gray-50 text-gray-600">{{ u.Correo }}</td>
                    <td class="py-3 border-b border-gray-50">
                      <span class="text-[10px] font-bold px-2.5 py-0.5 rounded-full"
                            [class.bg-green-50]="u.Estado"
                            [class.text-green-600]="u.Estado"
                            [class.bg-red-50]="!u.Estado"
                            [class.text-red-500]="!u.Estado">
                        {{ u.Estado ? 'Activa' : 'Inactiva' }}
                      </span>
                    </td>
                    <td class="py-3 border-b border-gray-50">
                      <span (click)="editar(u)" class="text-[12px] cursor-pointer mr-3 transition-all duration-150 hover:text-teal-principal" style="color: #6d7a7c;">Editar</span>
                      @if (u.Estado) {
                        <span (click)="toggleEstado(u)" class="text-[12px] font-bold cursor-pointer transition-all duration-150 hover:brightness-125" style="color: #e05c5c;">Desactivar</span>
                      } @else {
                        <span (click)="toggleEstado(u)" class="text-[12px] font-bold cursor-pointer transition-all duration-150 hover:brightness-125" style="color: #2fa88a;">Activar</span>
                      }
                    </td>
                  </tr>
                } @empty {
                  <tr>
                    <td colspan="4" class="py-8 text-center text-[13px] text-gray-400">
                      No se encontraron usuarios
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>

        </div>

        <!-- RIGHT: REGISTER / EDIT FORM -->
        <div class="lg:col-span-2 bg-white rounded-xl p-5 shadow-sm border border-gray-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <div class="text-[15px] font-bold text-gray-800 mb-4">
            {{ editingUser() ? 'Editar Usuario' : 'Registrar Usuario' }}
          </div>

          <label class="block text-[12px] mb-1.5" style="color: #6d7a7c;">Nombre completo</label>
          <input type="text" [(ngModel)]="formNombre" placeholder="Nombre del usuario"
                 class="w-full px-3 py-2.5 rounded-lg border text-[13px] mb-4"
                 style="border-color: #e6e9ea; background: #fafbfb; color: #1f2d33;">

          <label class="block text-[12px] mb-1.5" style="color: #6d7a7c;">Correo electrónico</label>
          <input type="email" [(ngModel)]="formCorreo" placeholder="correo&#64;citygrid.mx"
                 class="w-full px-3 py-2.5 rounded-lg border text-[13px] mb-4"
                 style="border-color: #e6e9ea; background: #fafbfb; color: #1f2d33;">

          <label class="block text-[12px] mb-1.5" style="color: #6d7a7c;">
            Contraseña
            @if (editingUser()) {
              <span class="text-[10px] text-gray-400 font-normal">(dejar vacío para mantener)</span>
            }
          </label>
          <input type="password" [(ngModel)]="formPassword" placeholder="••••••••"
                 class="w-full px-3 py-2.5 rounded-lg border text-[13px] mb-4"
                 style="border-color: #e6e9ea; background: #fafbfb; color: #1f2d33;">

          <label class="block text-[12px] mb-1.5" style="color: #6d7a7c;">Estado de cuenta</label>
          <div class="flex gap-2.5 mb-5">
            <span (click)="formEstado = true"
                  class="flex-1 text-center py-2.5 rounded-lg text-[13px] font-bold cursor-pointer transition-all duration-150"
                  [style.background]="formEstado ? '#16a99a' : '#f4f6f6'"
                  [style.color]="formEstado ? 'white' : '#6d7a7c'">
              Activa
            </span>
            <span (click)="formEstado = false"
                  class="flex-1 text-center py-2.5 rounded-lg text-[13px] font-semibold cursor-pointer transition-all duration-150 hover:brightness-95"
                  [style.background]="!formEstado ? '#e05c5c' : '#f4f6f6'"
                  [style.color]="!formEstado ? 'white' : '#6d7a7c'">
              Inactiva
            </span>
          </div>

          <div class="flex items-center gap-5">
            <button (click)="guardar()" [disabled]="cargandoForm()"
                    class="flex-1 text-[13px] font-bold py-2.5 rounded-lg text-white border-none cursor-pointer transition-all duration-150 hover:brightness-110 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
                    style="background: #16a99a;">
              {{ cargandoForm() ? 'Guardando...' : (editingUser() ? 'Actualizar' : 'Guardar') }}
            </button>
            @if (editingUser()) {
              <span (click)="cancelarEdicion()" class="text-[13px] cursor-pointer transition-all duration-150 hover:text-teal-principal" style="color: #6d7a7c;">Cancelar</span>
            } @else {
              <span (click)="limpiarForm()" class="text-[13px] cursor-pointer transition-all duration-150 hover:text-teal-principal" style="color: #6d7a7c;">Limpiar</span>
            }
          </div>
        </div>

      </div>

    </div>
  `
})
export class UsuariosPageComponent implements OnInit {
  public readonly usuarioService = inject(UsuarioService);

  protected searchTerm = signal('');
  protected editingUser = signal<Usuario | null>(null);
  protected formNombre = '';
  protected formCorreo = '';
  protected formPassword = '';
  protected formEstado = true;
  protected cargandoForm = signal(false);
  protected mensaje = signal<string | null>(null);
  protected mensajeTipo = signal<'exito' | 'error'>('exito');

  protected readonly filteredUsuarios = computed(() => {
    const term = this.searchTerm().toLowerCase().trim();
    const usuarios = this.usuarioService.usuarios();
    if (!term) return usuarios;
    return usuarios.filter(
      u => u.Nombre.toLowerCase().includes(term) || u.Correo.toLowerCase().includes(term)
    );
  });

  public ngOnInit(): void {
    this.usuarioService.obtenerUsuarios();
  }

  protected editar(u: Usuario): void {
    this.editingUser.set(u);
    this.formNombre = u.Nombre;
    this.formCorreo = u.Correo;
    this.formPassword = '';
    this.formEstado = u.Estado;
  }

  protected cancelarEdicion(): void {
    this.editingUser.set(null);
    this.limpiarForm();
  }

  protected limpiarForm(): void {
    this.formNombre = '';
    this.formCorreo = '';
    this.formPassword = '';
    this.formEstado = true;
    this.editingUser.set(null);
  }

  protected async guardar(): Promise<void> {
    if (!this.formNombre.trim() || !this.formCorreo.trim()) {
      this.mostrarMensaje('Completa todos los campos obligatorios', 'error');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.formCorreo.trim())) {
      this.mostrarMensaje('Correo electrónico no válido', 'error');
      return;
    }

    const editing = this.editingUser();
    this.cargandoForm.set(true);

    if (editing) {
      const datos: {
        nombre?: string;
        correo?: string;
        passwordhash?: string;
        estado?: boolean;
      } = {
        nombre: this.formNombre.trim(),
        correo: this.formCorreo.trim(),
        estado: this.formEstado
      };
      if (this.formPassword.trim()) {
        datos.passwordhash = await this.usuarioService.hashPassword(this.formPassword);
      }
      this.usuarioService.actualizarUsuario(editing.IdUsuario, datos).subscribe({
        next: () => {
          this.cancelarEdicion();
          this.mostrarMensaje('Usuario actualizado correctamente', 'exito');
          this.cargandoForm.set(false);
        },
        error: (err) => {
          this.mostrarMensaje(err?.message || 'Error al actualizar usuario', 'error');
          this.cargandoForm.set(false);
        }
      });
    } else {
      if (!this.formPassword.trim()) {
        this.mostrarMensaje('La contraseña es obligatoria', 'error');
        this.cargandoForm.set(false);
        return;
      }
      this.usuarioService.crearUsuario({
        Nombre: this.formNombre.trim(),
        Correo: this.formCorreo.trim(),
        PasswordHash: this.formPassword,
        Estado: this.formEstado
      }).subscribe({
        next: () => {
          this.limpiarForm();
          this.mostrarMensaje('Usuario creado correctamente', 'exito');
          this.cargandoForm.set(false);
        },
        error: (err) => {
          this.mostrarMensaje(err?.message || 'Error al crear usuario', 'error');
          this.cargandoForm.set(false);
        }
      });
    }
  }

  protected toggleEstado(u: Usuario): void {
    this.usuarioService.actualizarUsuario(u.IdUsuario, { estado: !u.Estado }).subscribe({
      next: () => {
        const accion = u.Estado ? 'desactivado' : 'activado';
        this.mostrarMensaje(`Usuario ${accion} correctamente`, 'exito');
      },
      error: (err) => {
        this.mostrarMensaje(err?.message || 'Error al cambiar estado del usuario', 'error');
      }
    });
  }

  private mostrarMensaje(msg: string, tipo: 'exito' | 'error'): void {
    this.mensaje.set(msg);
    this.mensajeTipo.set(tipo);
    setTimeout(() => this.mensaje.set(null), 4000);
  }
}
