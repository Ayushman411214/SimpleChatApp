const io = require("socket.io-client");
const socket = io("http://localhost:3000");
socket.on("connect", () => {
    console.log("connected");
    socket.emit("chat message", null);
    socket.emit("chat message", "string");
    socket.emit("chat message", 123);
    setTimeout(() => {
        socket.disconnect();
        process.exit(0);
    }, 1000);
});
socket.on("disconnect", () => {
    console.log("disconnected");
});
