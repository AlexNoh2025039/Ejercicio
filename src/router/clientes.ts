import { IncomingMessage, ServerResponse } from "node:http";
import { ClienteService } from "../service/clienteService";
 
const service = new ClienteService();
 
export async function routerCliente(req: IncomingMessage, res: ServerResponse) {
   
    res.setHeader("Content-Type", "application/json");
 
    const url = req.url ?? "";
    const metodo = req.method ?? "";
 
    try {
         if(metodo === "GET" && url === "/clientes"){
 
            const clientes = await service.listar();
 
            res.writeHead(200);
 
            res.end(JSON.stringify(clientes));
 
            return;
        }
 
         if(metodo === "POST" && url === "/clientes/post"){
            let body = "";
 
            req.on("data", chunk => {
                body += chunk;
            });
 
            req.on("end", async () => {
                try {
                  const cliente = JSON.parse(body);
                 
                  await service.agregar(cliente);
 
                  res.writeHead(201);
 
                  res.end(JSON.stringify({
                    mesaje: "cliente agregado"
                  }));
                } catch (error) {
                    res.writeHead(409);
 
                    res.end(JSON.stringify({
                        mensaje : (error as Error).message
                    }))
                };
            });
            return;
        }

        if (metodo === "GET" && url.startsWith("/clientes/")) {
 
            const id = Number(url.split("/")[2]);
 
            const cliente = await service.buscar(id);
 
            if (!cliente) {
                res.writeHead(404);
                res.end(JSON.stringify({
                    message: "clientes no encontrado"
                }));
                return;
            }
 
            res.writeHead(200);
            res.end(JSON.stringify(cliente));
            return;
        }
 
        if (metodo === "PUT" && url.startsWith("/clientes/")) {
 
            let body = "";
 
            req.on("data", (chunk) => {
                body += chunk;
            });
 
            req.on("end", async () => {
                try {
                    const cliente = JSON.parse(body);
 
                    await service.actualizar(cliente);
 
                    res.writeHead(200);
                    res.end(JSON.stringify({
                        message: "clientes actualizado correctamente"
                    }));
                } catch (error) {
                    res.writeHead(400);
                    res.end(JSON.stringify({
                        message: "Error al actualizar el cliente"
                    }));
                }
            });
 
            return;
        }

        if (metodo === "DELETE" && url.startsWith("/clientes/")) {
 
            const id = Number(url.split("/")[2]);
 
            await service.eliminar(id);
 
            res.writeHead(200);
            res.end(JSON.stringify({
                message: "Cliente eliminado correctamente"
            }));
            return;
        }
 
        res.writeHead(404);
        res.end(JSON.stringify({
            message: "Ruta no encontrada"
        }));

 
    } catch (error) {
        res.writeHead(500);
 
        res.end(JSON.stringify({
            mensaje: (error as Error).message
    }));
    }
}