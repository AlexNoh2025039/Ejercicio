ServidorCRUD

•	¿Qué es Node.js? 
Es un dominio de ejecución de JavaScript en el apartado del servidor, diseñado para crear aplicaciones o páginas webs escalables y en tiempo real.

•	¿Qué es un servidor HTTP? 
Es un software que recibe las solicitudes de los clientes a través de protocolos HTTP y entrega los recursos de una página web solicitada.

•	¿Cuál es la diferencia entre Node.js y Express? 
Node.js es un entorno de ejecución de JS del apartado del servidor, mientras que Express.js es un framework minimalista que simplifica la creación de aplicaciones web y APIs sobre Node.js.

•	¿Qué hace el módulo http? 
Permite crear servidores web y manejar solicitudes y respuestas HTTP en aplicaciones Node.js.

•	¿Qué significa REST?
Representational State Transfer: Transferencia de Estados Representacionales 

•	¿Qué es una API? 
Es un conjunto de reglas y protocolos que permiten que diferentes aplicaciones software se comuniquen entre si de manera estructurada y segura.

•	¿Qué diferencia existe entre GET y POST?
La solicitud GET manda a llamar los registros existentes almacenados del servidor que a solicitado el cliente, mientras que la solicitud POST realiza un registro de nuevos datos ingresados del cliente hacia el servidor para almacenarlos. 

•	¿Qué diferencia existe entre PUT y PATCH? 
La solicitud PUT modifica un registro por completo con nuevos datos ingresados, mientras que la solicitud PATCH modifica solo los campos específicos que se desean actualizar en tiempo parcial.

•	¿Qué hace DELETE?
La solicitud DELETE elimina los registros que el cliente desea borrar ya sea que existan o no en el servidor eliminado el registro o no sin hacer nada.  

•	¿Qué es JSON?
Es un formato de texto estándar para almacenar y transferir datos estructurados en pares clave-valor, compatible con la mayoría de los lenguajes de programación moderna.

Tecnologias: JSON, TypeScript, Node.js

Instalacion:

Ejecucion:
Rutas Disponibles:

// Entidad de producto
http://localhost:3000/productos
http://localhost:3000/productos/post
http://localhost:3000/productos/put/{id}
//buscar
http://localhost:3000/productos/{id}
//eliminar
http://localhost:3000/productos/{id}


//Entidad de cliente

http://localhost:3000/clientes
http://localhost:3000/clientes/post
http://localhost:3000/clientes/put/{id}
//buscar
http://localhost:3000/clientes/{id}
//eliminar
http://localhost:3000/clientes/{id}