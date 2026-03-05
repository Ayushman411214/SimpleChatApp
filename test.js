const io = require("socket.io-client");
const socket = io("http://localhost:3000");
socket.on("connect", () => {
    console.log("connected");
    socket.emit("chat message", { name: "test", text: "hello" });
});
socket.on("chat message", (msg) => {
    console.log("got message:", msg);
    process.exit(0);
});
