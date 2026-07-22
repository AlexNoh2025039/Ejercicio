import { IncomingMessage, ServerResponse } from "node:http";
import { ProductoService } from "../service/ProductoService";

const service = new ProductoService();

export async function routerProducto(req: IncomingMessage, res: ServerResponse) {
    res.setHeader("Content-Type", "application/json");

    const url = req.url ?? "";
    const metodo = req.method ?? "";

    try {
        if(metodo === "GET" && url === "/productos"){

            const productos = await service.listar();

            res.writeHead(200);

            res.end(JSON.stringify(productos));

            return;
        }

        if(metodo === "POST" && url === "/productos/post"){
            let body = "";

            req.on("data", chunk => {
                body += chunk;
            });

            req.on("end", async () => {
                try {
                  const producto = JSON.parse(body);
                  
                  await service.crear(producto);

                  res.writeHead(201);

                  res.end(JSON.stringify({
                    mesaje: "Producto agregado"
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

         if (metodo === "GET" && url.startsWith("/productos/")) {
 
            const id = Number(url.split("/")[2]);
 
            const cliente = await service.buscar(id);
 
            if (!cliente) {
                res.writeHead(404);
                res.end(JSON.stringify({
                    message: "Productos no encontrado"
                }));
                return;
            }
 
            res.writeHead(200);
            res.end(JSON.stringify(cliente));
            return;
        }
 
        if (metodo === "PUT" && url.startsWith("/productos/")) {
 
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
                        message: "Producto actualizado correctamente"
                    }));
                } catch (error) {
                    res.writeHead(400);
                    res.end(JSON.stringify({
                        message: "Error al actualizar el producto"
                    }));
                }
            });
 
            return;
        }

        if (metodo === "DELETE" && url.startsWith("/productos/")) {
 
            const id = Number(url.split("/")[2]);
 
            await service.eliminar(id);
 
            res.writeHead(200);
            res.end(JSON.stringify({
                message: "Producto eliminado correctamente"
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