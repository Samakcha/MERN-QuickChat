import { Server } from 'socket.io'
import http from 'http'
import express from 'express'

const app = express()
const server = http.createServer(app)

//creating the socket io server
const io = new Server(server, {
  cors: {
    origin: ['http://localhost:5173']
  }
})
const socketOnlineUsers = {}

// this will return the socket id when we give the userId
export function getReceiverSocketId(userId) {
  return socketOnlineUsers[userId]
}

//to store the online users
//and since it is an object it will be store in the format {userId: socketId}


//now we have to listen to incoming connections 
io.on("connection", (socket) => {
  console.log('A user is connected', socket.id)

  const userId = socket.handshake.query.userId

  if (userId) socketOnlineUsers[userId] = socket.id
  
  //io.emit() is used to send a broadcast or an event to all the online clients 
  io.emit('getOnlineUsers', Object.keys(socketOnlineUsers))

  socket.on('disconnect', () => {
    console.log('A user is disconnected', socket.id)
    delete socketOnlineUsers[userId]
    io.emit("getOnlineUsers", Object.keys(socketOnlineUsers))
  })
})

export {io, server, app}