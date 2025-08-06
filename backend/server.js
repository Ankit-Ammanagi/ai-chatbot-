const app = require('./src/app');
const { createServer } = require('http')
const { Server } = require('socket.io')

const httpServer = createServer(app)
const io = new Server(httpServer)



io.on("connection", (socket) => {
    console.log("connected")

    socket.on("disconnect",()=>{
        console.log("a user diconnected")
    })
})

httpServer.listen(3000, () => {
    console.log('server is running at port 3000')
})