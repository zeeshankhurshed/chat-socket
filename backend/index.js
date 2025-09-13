import express from "express";
import http from "http";
import { Server } from "socket.io";
import userRoutes from "./routes/userRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";
import { initSocket } from "./socket/index.js";

const app = express();
const server = http.createServer(app);

// socket.io server
const io = new Server(server, {
  cors: { origin: "*", methods: ["GET", "POST"] },
});

// middleware
app.use(express.json());

// routes
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);

// error handlers
app.use(notFound);
app.use(errorHandler);

// init socket logic
initSocket(io);

// run server
const PORT = 4000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
