export interface Usuario {
  IdUsuario: number;
  IdRol: number;
  Nombre: string;
  Correo: string;
  PasswordHash: string;
  Estado: boolean;
  FechaRegistro: string;
}
