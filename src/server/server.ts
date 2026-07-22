import { createServer, Server as HttpServer } from "node:http";
import { routerCliente } from "../router/clientes";
import { routerProducto } from "../router/productos";

export class Server {
    private server: HttpServer;
    private port: number;

    constructor(port: number = 3000) {
        this.port = port;

        this.server = createServer(async (req, res) => {
            const url = req.url ?? "";

            if (url.startsWith("/productos")) {
                await routerProducto(req, res);
                return;
            }

            if (url.startsWith("/clientes")) {
                await routerCliente(req, res);
                return;
            }

            res.writeHead(404, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ mensaje: "Recurso no encontrado" }));
        });
    }

    public listen(): void {
        this.server.listen(this.port, () => {
            console.log("\n---------------------");
            console.log(`Servidor Iniciado en el puerto ${this.port}`);
            console.log(`http://localhost:${this.port}`);
            console.log("---------------------");
        });
    }
}