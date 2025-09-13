const express = require('express');
const app = express();
const http = require('http');
const server = http.createServer(app);
const Server = require('socket.io');
const io = new Server(server);

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

io.on('connection', (socket) => {

  // Send broadcast to all clients.
  socket.on('user connected', (user) => {
    socket.username = user.username;
    io.emit('user connected', {...user, id: socket.id});
    console.log(JSON.stringify({'user connected': {id: socket.id, username: socket.username}}));
  });

  socket.on('chat message', (message) => {
    socket.broadcast.emit('chat message', {username: socket.username, message});
    console.log(JSON.stringify({'chat message': {id: socket.id, message}}));
  });

  socket.on('typing', (status) => {
    socket.broadcast.emit('typing', {id: socket.id, username: socket.username, status});
    console.log(JSON.stringify({'typing': {id: socket.id, username: socket.username, status}}));
  });

  socket.on('whos online', () => {
    // console.log(io.engine.clients);
    // console.log(io.engine.clientsCount);

    // console.log(io.eio.clients);
    // console.log(io.eio.clientsCount);

    // console.log(io.sockets.sockets);

    // console.log(io.sockets.connected);

    // io.clients((error, clients) => {
    //   if (error) throw error;
    //   console.log(clients);       // => [6em3d4TJP8Et9EMNAAAA, G5p55dHhGgUnLUctAAAB]
    // });

    const sockets = io.sockets.adapter.nsp.sockets;
    let usersConnected = [];
    for (const i in sockets) {
      usersConnected.push(sockets[i].username);
    }
    socket.emit('whos online', usersConnected);

    // console.log(io.sockets.adapter.nsp.connected);
  });

  socket.on('disconnect', () => {
    io.emit('user disconnect', {username: socket.username});
    console.log(JSON.stringify({'user disconnect': {id: socket.id, username: socket.username}}));
  });
});

server.listen(3000, () => {
  console.log('Listening on *:3000');
});
