import { ProductosRepository } from "../data/ProductoRepository";
import { Producto } from "../models/Producto";

export class ProductoService{
    private repository = new ProductosRepository();

    private validarNombreDireccion(texto: string): boolean{
        const dominio = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{3,}$/;
        return dominio.test(texto);
    }

    async listar(): Promise<Producto[]>{
        return await this.repository.obtenerProductos();
    }

    async crear(producto: Producto): Promise<void>{
        const productos = await this.repository.obtenerProductos();

        const existe = productos.some(p => p.id === producto.id);

        if(existe){
            throw new Error("Ya existe un producto con este ID.")
        }

        if(!this.validarNombreDireccion(producto.nombre)){
            throw new Error("El nombre debe de tener al menos 3 catacteres.");
        }

        if(producto.precio <= 0){
            throw new Error("El producto no puede ser negativo, y debe tener un valor.");
        }

        if(producto.stock < 0){
            throw new Error("El stock del producto no debe ser negativo.");
        }

        if(!this.validarNombreDireccion(producto.categoria)){
            throw new Error("La descripcion no debe ser vacia ni menor de 3.");
        }

        productos.push(producto);
        await this.repository.guardarProducto(productos);
    }

     async buscar(id:number): Promise<Producto | undefined>{
        const productos = await this.repository.obtenerProductos();

        return productos.find(u => u.id === id);
    }

    async actualizar(producto: Producto): Promise<void> {
        const productos = await this.repository.obtenerProductos();
        const indice = productos.findIndex(p => p.id === producto.id)

        if(indice === -1){
            throw new Error("No existe un usuario con ese ID.");
        }
      
        if(!this.validarNombreDireccion(producto.nombre)){
            throw new Error("El nombre debe de tener al menos 3 catacteres.");
        }

        if(producto.precio <= 0){
            throw new Error("El producto no puede ser negativo, y debe tener un valor.");
        }

        if(producto.stock < 0){
            throw new Error("El stock del producto no debe ser negativo.");
        }

        if(!this.validarNombreDireccion(producto.categoria)){
            throw new Error("La descripcion no debe ser vacia ni menor de 3.");
        }

        productos[indice] = producto;

        await this.repository.guardarProducto(productos);

        console.log("Producto Actualizado.");
    }

    async eliminar(id:number): Promise <void>{
            const productos = await this.repository.obtenerProductos();

            const nuevos = productos.filter(p => p.id !== id);

            if(nuevos.length === productos.length){
                false;
            }

            await this.repository.guardarProducto(nuevos);

    }
}