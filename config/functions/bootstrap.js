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

  io.on('connection', socket => {
    strapi.log.warn('a user connected');
    socket.on('disconnect', function() {
      strapi.log.warn('user disconnected');
    });

    socket.on('join', async data => {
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

    socket.on('offer', async data =>  {
      try {
        strapi.log.info('data.receiverId', data.receiver);
        io.to(data.receiver).emit('offerCall', {
          data: data,
        });
      } catch (err) {
        strapi.log.error(err);
      }
    });

    socket.on('sendIceCandiate', async data => {
      try {
        strapi.log.info('data.receiverIdssss', data.receiver);
        strapi.log.info('data', data);
        io.to(data.receiver).emit('answerIceCandiate', {
          data: data,
        });
      } catch (err) {
        strapi.log.error(err);
      }
    });

    socket.on('sendLocalDescription', async data => {
      try {
        io.to(data.receiver).emit('answerLocalDescription', {
          data: data,
        });
      } catch (err) {
        strapi.log.error(err);
      }
    });

    socket.on('sendEndCall', async data => {
      try {
        io.to(data.receiver).emit('endCall');
      } catch (err) {
        strapi.log.error(err);
      }
    });
  });
};
