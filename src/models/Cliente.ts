import { Estado } from "./EstadoCliente";

export interface Cliente{
  id: number,
  nombre: string,
  apellido: string,
  saldo: number,
  correo: string,
  telefono: string,
  direccion: string,
  estado: Estado
}
