const { Server } = require("socket.io");
const http = require("http");
const express = require("express");
const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

let locked = false;
let winner = null;

io.on("connection", (socket) => {
  socket.on("buzz", (name) => {
    if (!locked) {
      locked = true;
      winner = name;
      io.emit("winner", winner);
    }
  });

  socket.on("reset", () => {
    locked = false;
    winner = null;
    io.emit("reset");
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log("Server listening on port", PORT));
