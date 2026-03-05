// server.js
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Serve static files from public/
app.use(express.static("public"));

// Simple in-memory message history (last 100)
const history = [];

io.on("connection", (socket) => {
  console.log("a user connected:", socket.id);

  // send history to new client
  socket.emit("history", history);

  // receive chat message from a client
  socket.on("chat message", (msg) => {
    if (!msg || typeof msg !== 'object') return;

    // msg: { name: 'Alice', text: 'hello' }
    const entry = {
      id: Date.now() + "-" + Math.floor(Math.random() * 1000),
      name: msg.name || "Anonymous",
      text: msg.text || "",
      ts: new Date().toISOString(),
    };

    // keep last 100 messages
    history.push(entry);
    if (history.length > 100) history.shift();

    // broadcast to all clients (including sender)
    io.emit("chat message", entry);
  });

  socket.on("disconnect", () => {
    console.log("user disconnected:", socket.id);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
