export const initSocket = (io) => {
  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    // broadcast message to all
    socket.on("send message", (message) => {
      io.emit("message", { id: socket.id, message });
    });

    // private message
    socket.on("chat message", (msg, id) => {
      io.to(id).emit("chat message", { from: socket.id, message: msg });
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });
  });
};
