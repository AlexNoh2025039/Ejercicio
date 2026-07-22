import { Server } from "./server/server";

const app = new Server(3000);
app.listen();