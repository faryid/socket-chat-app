const http = require("http");
const path = require("path");

// 3rd party libraries.
const express = require("express");
const { Server } = require("socket.io");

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

const toTimeString = (date) => {
  return new Date(date)
    .toLocaleString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true, // a.m. p.m.
    })
    .toLowerCase();
};

const usersConnected = () => {
  const users = [];
  for (const [id, socket] of io.sockets.sockets) {
    users.push({
      id: id,
      name: socket.userdata.name,
      timestamp: socket.userdata.timestamp,
    });
  }
  return users;
};

// Create a socket.io connection.
io.on("connection", (socket) => {
  console.log("n: a user connected.");
  socket.on("user-connect", ({ name, timestamp }) => {
    console.log(name, toTimeString(timestamp));
    socket.userdata = { name, timestamp };
    io.emit("user-connect", usersConnected());
  });

  socket.on("disconnect", () => {
    console.log("n: a user disconnected.");
    io.emit("user-disconnect", usersConnected());
  });

  socket.on("chat-message", (message) => {
    io.emit("chat-message", message);
  });
});
