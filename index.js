const express = require("express");
const {Server} = require("socket.io");

const app = express();
const http = require("http");
const server = http.createServer(app);
const io = new Server(server);

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

server.listen(3000, () => {
  console.log("Server listening at port 3000.");
});

io.on("connection", socket => {
  console.log("A user connected.");

  socket.on("disconnect", () => {
    console.log("A user disconnected.");
  });
});
