'use strict';

/**
 * An asynchronous bootstrap function that runs before
 * your application gets started.
 *
 * This gives you an opportunity to set up your data model,
 * run jobs, or perform some special logic.
 *
 * See more details here:
 * https://strapi.io/documentation/developer-docs/latest/setup-deployment-guides/configurations.html#bootstrap
 */


async function getRoom(id) {
  return await strapi.query('message-rooms').findOne({ id });
}

function userIsInRoom(userId, room) {
  for (let user of room.users) {
    if (user.id === userId) {
      return true;
    }
  }
  return false;
}

module.exports = () => {
  var io = require('socket.io')(strapi.server, {
    cors: {
      origin: 'http://localhost:3000',
      methods: ['GET', 'POST'],
      allowedHeaders: ['Content-Type', 'Authorization'],
      credentials: true,
    },
  });

  io.on('connection', function(socket) {
    strapi.log.warn('[Socket] a user connected');
    socket.on('disconnect', function() {
      strapi.log.warn('[Socket] user disconnected');
    });

    socket.on('join', async function(data) {
      socket.join(data.roomId);
    });

    socket.on('sendMessage', async function(data, callback) {
      try {
        const room = await getRoom(data.roomId);

        if (room) {
          if (userIsInRoom(data.userId, room)) {
            const newMessage = await strapi.query('messages').create({
              content: data.message,
              user: data.userId,
              'message-rooms': data.roomId,
            });

            io.to(data.roomId).emit('newMessage', {
              message: data.message,
              user: data.userId,
              id: newMessage.id,
              updated_at: newMessage.updated_at,
            });
          } else {
            callback('User not in room');
          }
        } else {
          callback('Room not found');
        }
        callback();
      } catch (err) {
        strapi.log.error(err);
      }
    });

    socket.on('offer', async function(data, callback) {
      try {
        console.log('data.receiverId', data.receiver);
        io.to(data.receiver).emit('offerCall', {
          data: data,
        });
      } catch (err) {
        console.log(err);
      }
    });

    socket.on('sendIceCandiate', async function(data) {
      try {
        console.log('data.receiverIdssss', data.receiver);
        console.log('data', data);
        io.to(data.receiver).emit('answerIceCandiate', {
          data: data,
        });
      } catch (err) {
        console.log(err);
      }
    });

    socket.on('sendLocalDescription', async function(data) {
      try {
        io.to(data.receiver).emit('answerLocalDescription', {
          data: data,
        });
      } catch (err) {
        console.log(err);
      }
    });

    socket.on('sendEndCall', async function(data) {
      try {
        io.to(data.receiver).emit('endCall');
      } catch (err) {
        console.log(err);
      }
    });

    socket.on('offer', async function(data, callback) {
      try {
        console.log('data.receiverId', data.receiver);
        io.to(data.receiver).emit('offerCall', {
          data: data,
        });
      } catch (err) {
        console.log(err);
      }
    });

    socket.on('sendIceCandiate', async function(data) {
      try {
        console.log('data.receiverIdssss', data.receiver);
        console.log('data', data);
        io.to(data.receiver).emit('answerIceCandiate', {
          data: data,
        });
      } catch (err) {
        console.log(err);
      }
    });

    socket.on('sendLocalDescription', async function(data) {
      try {
        io.to(data.receiver).emit('answerLocalDescription', {
          data: data,
        });
      } catch (err) {
        console.log(err);
      }
    });

    socket.on('sendEndCall', async function(data) {
      try {
        io.to(data.receiver).emit('endCall');
      } catch (err) {
        console.log(err);
      }
    });
  });
};
