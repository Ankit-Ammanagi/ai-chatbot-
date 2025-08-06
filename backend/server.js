require('dotenv/config')
const app = require('./src/app');
const { createServer } = require('http')
const { Server } = require('socket.io');
const generateRespone = require('./src/services/ai.services');

const httpServer = createServer(app)
const io = new Server(httpServer)


io.on("connection", (socket) => {
    console.log("connected")

    socket.on("disconnect", () => {
        console.log("a user diconnected")
    })

    socket.on("ai-message", async (data) => {
        console.log(data)
        const response = await generateRespone(data.prompt)
        socket.emit("ai-message-response", { response })
        console.log(response)
    })

})

httpServer.listen(3000, () => {
    console.log('server is running at port 3000')
})