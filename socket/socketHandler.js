const jwt = require('jsonwebtoken')
const User = require('../models/User')
const Message = require('../models/Message')

const onlineUsers = new Map()

module.exports = (io) => {
  io.on('connection', (socket) => {
    console.log('User connected:', socket.id)

    socket.on('userOnline', async (token) => {
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        onlineUsers.set(decoded.id, socket.id)
        await User.findByIdAndUpdate(decoded.id, { isOnline: true })
        io.emit('onlineUsers', Array.from(onlineUsers.keys()))
      } catch {}
    })

    socket.on('sendMessage', async (data) => {
      try {
        const { token, receiverId, message } = data
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        const newMessage = await Message.create({
          sender: decoded.id,
          receiver: receiverId,
          message
        })
        const receiverSocket = onlineUsers.get(receiverId)
        if (receiverSocket) {
          io.to(receiverSocket).emit('receiveMessage', newMessage)
        }
        socket.emit('receiveMessage', newMessage)
      } catch {}
    })

    socket.on('disconnect', async () => {
      for (let [userId, socketId] of onlineUsers) {
        if (socketId === socket.id) {
          onlineUsers.delete(userId)
          await User.findByIdAndUpdate(userId, { isOnline: false })
          break
        }
      }
      io.emit('onlineUsers', Array.from(onlineUsers.keys()))
    })
  })
}