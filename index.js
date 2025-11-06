require('dotenv').config()
const cors = require('cors')
const express = require('express')
const routes = require('./routing/routes')
require('./config/db')

const server = express()

server.use(cors())
server.use(express.json())
server.use(routes)

const PORT = 3000

server.listen(PORT,()=>{
    console.log("Server Started!!!");    
})

server.get('/',(req,res)=>{
    res.status(200).send(`<h1>Server started!!!</h1>`)
})