const http = require("http");
const path = require("path");

// 3rd party libraries.
const express = require("express");
const {Server} = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

app.get("/site.webmanifest", (req, res) => {
  res.sendFile(__dirname + "/site.webmanifest");
});

// Serve public directory as a static directory.
app.use("/static", express.static(path.join(__dirname, "public")));

server.listen(3000, () => {
  console.log("Server listening at port 3000.");
});

// Create a socket.io connection.
io.on("connection", socket => {
  console.log("n: a user connected.");

  socket.on("disconnect", () => {
    console.log("n: a user disconnected.");
  });

  socket.on("chat-message", message => {
    io.emit("chat-message", message);
  });
});
