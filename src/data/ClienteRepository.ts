import { readFile, writeFile } from "fs/promises";
import { Cliente } from "../models/Cliente";

export class ClienteRepository{

    private ruta = "./src/data/clientes.json";

    async obtenerClientes(): Promise<Cliente[]>{
        try {
            const data = await readFile(this.ruta, "utf-8");
            return JSON.parse(data);
        } catch (error) {
            return[];
        }
    }

    async guardarClientes(clientes: Cliente[]): Promise<void>{
        try {
            await writeFile(this.ruta, JSON.stringify(clientes, null, 4));
        } catch (error) {
            console.log("Error al guardar");
            throw error;
        }
    }
}