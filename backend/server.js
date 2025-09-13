// packages
import express from 'express';
import http from 'http';
import { Server } from 'socket.io';

// create instances & make server
const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // ⚠️ in production set to your frontend URL
    methods: ["GET", "POST"],
  },
});

// serve static files (if needed)
app.use(express.static('public'));

// create connection
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // send message to all users
socket.on('send message', (message) => {
  io.emit('message', { id: socket.id, message, name: "Guest" }); 
});


  // send message to specific user
  socket.on('chat message', (msg, id) => {
    io.to(id).emit('chat message', { from: socket.id, message: msg });
  });

  // disconnect user
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// run server
server.listen(4000, () => {
  console.log('Server is running on port 4000');
});
