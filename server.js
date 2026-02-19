const app = require('./app')
const http = require('http')
const connectDB = require('./configs/db')

connectDB()
const server = http.createServer(app)

server.listen(3000,()=>{
    console.log("Running")
})
