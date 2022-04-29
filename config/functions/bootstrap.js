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


async function userExist(id) {
  const user = await strapi.query('user').findOne({ id });
  return user;
}

async function getRoom(id) {
  const room = await strapi.query('message-rooms').findOne({ id });
  return room;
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
    console.log('a user connected');
    socket.on('disconnect', function() {
      console.log('user disconnected');
    });

    socket.on('join', async function(data) {
      socket.join(data.roomId);
    });

    socket.on('sendMessage', async function(data, callback) {
      try {
        const user = await userExist(data.userId);
        if (user) {
          io.to(user.id).emit('newMessage', {
            message: data.message,
            user: user.username,
          });
        } else {
          callback('User not found');
        }
        callback();
      } catch (err) {
        console.log(err);
      }
    });

    socket.on('testRoom', async function(data, callback) {
      try {
        const room = await getRoom(data.roomId);

        if (room) {
          if (userIsInRoom(data.userId, room)) {
            const test = await strapi.query('messages').create({
              content: data.message,
              user: data.userId,
              'message-room': data.roomId,
            });

            io.to(data.roomId).emit('newMessage', {
              message: data.message,
              user: data.userId,
              id: test.id,
            });
          } else {
            callback('User not in room');
          }
        } else {
          callback('Room not found');
        }
        callback();
      } catch (err) {
        console.log(err);
      }
    });
  });
};
