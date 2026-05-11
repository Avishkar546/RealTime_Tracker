const http = require('http');
const express = require('express');
const socketio = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketio(server);

app.get("/", (req, res) => {
    res.json({"status":"ok", "message":"Working fine"});
})

server.listen(8080, () => {
    console.log("Server is listening on port 8080");
})