import { Categorias } from "./Categoria";
import { Estado } from "./EstadoProducto";

export interface Producto{
    id : number,
   nombre :  string ,
   descripcion :  string ,
   precio :number,
   stock : number,
   categoria :  Categorias ,
   estado : Estado
}