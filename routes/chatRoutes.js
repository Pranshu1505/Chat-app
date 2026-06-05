const express = require('express')
const router = express.Router()
const auth = require('../middleware/authMiddleware')
const Message = require('../models/Message')
const User = require('../models/User')

// Sare users fetch karo
router.get('/users', auth, async (req, res) => {
  try {
    const users = await User.find({ _id: { $ne: req.user.id } }).select('-password')
    res.json(users)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// Messages fetch karo
router.get('/messages/:userId', auth, async (req, res) => {
  try {
    const messages = await Message.find({
      $or: [
        { sender: req.user.id, receiver: req.params.userId },
        { sender: req.params.userId, receiver: req.user.id }
      ]
    }).sort('createdAt')
    res.json(messages)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router