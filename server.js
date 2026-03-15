
const users = {}
const express = require("express")
const http = require("http")
const { Server } = require("socket.io")

const app = express()
const server = http.createServer(app)
const io = new Server(server)

app.use(express.static(__dirname))

io.on("connection", (socket) => {
    console.log("User connected")

    socket.on("new user", (username) => {
        users[socket.id] = username
        io.emit("user list", Object.values(users))
    })

    socket.on("chat message", (msg) => {
        io.emit("chat message", msg)
    })

    socket.on("disconnect", () => {
        delete users[socket.id]
        io.emit("user list", Object.values(users))
    })
})

server.listen(3000, () => {
    console.log("Server running on port 3000")
})