const { Server } = require("socket.io");
const jwt = require("jsonwebtoken");
const config = require("./config/env");

let io = null;

function initSocket(server) {
  if (io) return io;

  io = new Server(server, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
    },
  });

  io.use((socket, next) => {
    const token = socket.handshake.auth?.token || socket.handshake.query?.token;
    if (!token) {
      return next();
    }
    try {
      const payload = jwt.verify(token, config.jwtSecret);
      socket.userId = payload.id;
    } catch (err) {
      console.warn("Socket auth failed:", err.message);
    }
    next();
  });

  io.on("connection", (socket) => {
    if (socket.userId) {
      socket.join(`user-${socket.userId}`);
      console.log(`User connected: ${socket.userId}`);
    }

    socket.on("disconnect", () => {
      if (socket.userId) {
        console.log(`User disconnected: ${socket.userId}`);
      }
    });
  });

  return io;
}

function getIO() {
  return io;
}

module.exports = { initSocket, getIO };