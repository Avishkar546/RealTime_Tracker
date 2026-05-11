const http = require('http');
const express = require('express');
const socketio = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketio(server);

app.set("view engine", "ejs");
app.set(express.static(path.join(__dirname, "public")));
app.use(express.static('public')); 

app.get("/", (req, res) => {
    res.render("index");
})

io.on("connection", function(socket) {
    socket.on("send-location", function(data) {
        io.emit("receive-location", {id:socket.id, ...data})
    })

    socket.on("disconnect", function() {
        io.emit("user-disconnected", socket.id);
    })
    console.log("connected");
})

server.listen(8080, () => {
    console.log("Server is listening on port 8080");
})