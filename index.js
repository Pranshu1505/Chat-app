require('dotenv').config()
const express = require('express')
const http = require('http')
const socketIO = require('socket.io')
const mongoose = require('mongoose')

const app = express()
const server = http.createServer(app)
const io = socketIO(server)

app.use(express.json())
// app.use(express.static('public'))

// MongoDB connect
mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log('MongoDB connected ✅'))
  .catch((err) => console.log('MongoDB Error:', err))

// Routes
app.use('/auth', require('./routes/authRoutes'))
app.use('/chat', require('./routes/chatRoutes'))

// Socket
require('./socket/socketHandler')(io)

// Landing page
app.get('/', (req, res) => {
  res.redirect('/landing.html')
})
app.use(express.static('public'))

server.listen(process.env.PORT || 3000, () => {
  console.log(`Server chal raha hai: http://localhost:${process.env.PORT || 3000}`)
})