# 💬 Real-time Chat App

A real-time one-to-one chat application built with Node.js, Express, MongoDB, and Socket.io.

## 🚀 Live Demo
[Chat App on Render](https://your-app.onrender.com)

## ✨ Features
- 🔐 Register & Login (JWT Authentication)
- 💬 Real-time messaging (Socket.io)
- 🟢 Online/Offline status
- 🔍 User search
- 📱 Responsive UI

## 🛠️ Tech Stack
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Real-time:** Socket.io
- **Auth:** JWT, bcryptjs
- **Frontend:** HTML, CSS, Vanilla JS

## ⚙️ Installation

```bash
# Clone karo
git clone https://github.com/Pranshu1505/Chat-app.git
cd Chat-app

# Dependencies install karo
npm install

# .env file banao
cp .env.example .env
# MONGO_URL aur JWT_SECRET daalo

# Run karo
node index.js
```

## 🔑 Environment Variables
```
MONGO_URL=your_mongodb_url
JWT_SECRET=your_secret_key
PORT=3000
```

## 📁 Project Structure
```
chat-app/
├── middleware/      # JWT auth middleware
├── models/          # MongoDB models
├── public/          # Frontend HTML files
├── routes/          # API routes
├── socket/          # Socket.io handler
└── index.js         # Entry point
```

## 📡 API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /auth/register | Register |
| POST | /auth/login | Login |
| GET | /chat/users | Sare users |
| GET | /chat/messages/:userId | Messages |

## 👨‍💻 Author
**Pranshu** - [GitHub](https://github.com/Pranshu1505)