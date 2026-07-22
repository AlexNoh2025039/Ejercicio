import { ClienteRepository } from "../data/ClienteRepository";
import { Cliente } from "../models/Cliente";
 
export class ClienteService {
    private repository = new ClienteRepository();
 
    private validarEmail(email: string): boolean {
        const dominio = /^[\w\.-]+@(gmail|hotmail|outlook)\.com$/i;
        return dominio.test(email);
    }
 
    private validarNombreApellido(texto: string): boolean {
        const dominio = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{3,}$/;
        return dominio.test(texto);
    }
 
    private validartelefono(telefono: string): boolean {
        const regexFlexible = /^\+[1-9][0-9\s-]{6,18}$/;
        return regexFlexible.test(telefono.trim());
    }
 
    private validarDireccion(direccion: string): boolean {
         const dominio = /^[a-zA-Z0-9áéíóúÁÉÍÓÚñÑ\s#.,-]{10,}$/;
         return dominio.test(direccion);
    }
 
     async listar(): Promise<Cliente[]> {
        return await this.repository.obtenerClientes();
    }
 
     async agregar(cliente: Cliente): Promise<void> {
            const clientes = await this.repository.obtenerClientes();
 
            const existe = clientes.some((u: Cliente) => u.id === cliente.id);
 
            if (existe) {
                throw new Error("Ya existe un Cliente con ese ID.");
            }
 
            if (!this.validarNombreApellido(cliente.nombre)) {
                throw new Error("El nombre del cliente no es válido");
            }
 
            if (!this.validarNombreApellido(cliente.apellido)) {
                throw new Error("El apellido del cliente no es válido");
            }

            if(!this.validartelefono(cliente.telefono)){
                throw new Error("Debe de ingresar un numero asi: +502 1252-5123");
            }
 
            if (!this.validarEmail(cliente.correo)) {
                throw new Error(`ERROR. El correo: ${cliente.correo} no es valido. Usar solo @gmail, @hotmail o @outlook`);
            }
 
            if (!this.validarDireccion(cliente.direccion)) {
                throw new Error("La dirección no puede estar vacía");
            }
 
            clientes.push(cliente);
            await this.repository.guardarClientes(clientes);
    }
 
     async buscar(id: number): Promise<Cliente | undefined> {
        const clientes = await this.repository.obtenerClientes();
        return clientes.find((u: Cliente) => u.id === id);
    }
 
     async actualizar(cliente: Cliente): Promise<void> {
            const clientes = await this.repository.obtenerClientes();
            const indice = clientes.findIndex((u: Cliente) => u.id === cliente.id);
 
            if (indice === -1) {
                throw new Error("No existe un Cliente con ese ID.");
            }
 
            if (!this.validarNombreApellido(cliente.nombre)) {
                throw new Error("El nombre del cliente no es válido");
            }
 
            if (!this.validarNombreApellido(cliente.apellido)) {
                throw new Error("El apellido del cliente no es válido");
            }

            if(!this.validartelefono(cliente.telefono)){
                throw new Error("Debe de ingresar un numero asi: +502 1252-5123");
            }
 
            if (!this.validarEmail(cliente.correo)) {
                throw new Error(`ERROR. El correo: ${cliente.correo} no es valido. Usar solo @gmail, @hotmail o @outlook`);
            }
 
            if (!this.validarDireccion(cliente.direccion)) {
                throw new Error("La dirección no puede estar vacía");
            }
 
            clientes[indice] = cliente;
 
            await this.repository.guardarClientes(clientes);
            console.log("Cliente Actualizado.");
    }
 
async eliminar(id: number): Promise<void> {
        const clientes = await this.repository.obtenerClientes();
        const nuevos = clientes.filter(c => c.id !== id);

        if(nuevos.length === clientes.length){
            false;
        }

        await this.repository.guardarClientes(nuevos);
}
}