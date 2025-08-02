const http = require('http');
const express = require("express");
const { Server } = require('socket.io');


const app = express()

const server = http.createServer(app);
const io = new Server(server);

io.on('connection', (socket) => {
    console.log("a user connected", socket.id);
    socket.on('message', (message) => {
        io.emit('message', message);
    })
});

app.use(express.static('/public'));

app.get('/' , (req , res)=> {
    return res.sendFile(__dirname + '/public/index.html');
})
server.listen(9000 , ()=> {
    console.log("server started on port no 9000")
})