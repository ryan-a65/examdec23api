require('dotenv').config()
const express = require('express')
const cors = require('cors')
const routes = require('./routes/allRoutes')
const errorMiddleware = require('./middlewares/errorMiddleware')
require('./config/db')

const server = express()

server.use(cors())
server.use(express.json())
server.use(routes)

server.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: "Blog API server is running",
        data: null
    })
})

server.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found",
        data: null
    })
})

server.use(errorMiddleware)

const PORT = process.env.PORT
server.listen(PORT, () => {
    console.log("Server started");
})
