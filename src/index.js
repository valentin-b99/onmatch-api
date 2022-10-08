'use strict';

const SocketIo = require('socket.io');

module.exports = {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/*{ strapi }*/) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   *
   * See more details here:
   * https://docs.strapi.io/developer-docs/latest/setup-deployment-guides/configurations/optional/functions.html
   */
  bootstrap({ strapi }) {
    const getRoom = async id => await strapi.query('message-rooms').findOne({ id });

    const userIsInRoom = (userId, room) => {
      for (const user of room.users) {
        if (user.id === userId) {
          return true;
        }
      }
      return false;
    };

    let io;
    try {
      io = SocketIo(strapi.server, {
        cors: {
          origin: 'http://localhost:3000', // TODO env var
          methods: ['GET', 'POST'],
          allowedHeaders: ['Content-Type', 'Authorization'],
          credentials: true,
        },
      });
    } catch (e) {
      strapi.log.error('Strapi server cannot establish socket server...\nError:', e);
    }

    if (io) {
      io.on('connection', socket => {
        strapi.log.warn('[Socket] a user connected');
        socket.on('disconnect', () => strapi.log.warn('[Socket] user disconnected'));

        socket.on('join', async data => socket.join(data.roomId));

        socket.on('sendMessage', async (data, callback) => {
          try {
            const room = await getRoom(data.roomId);

            if (room) {
              if (userIsInRoom(data.userId, room)) {
                const newMessage = await strapi.query('messages')
                  .create({
                    data: {
                      content: data.message,
                      user: data.userId,
                      messageRoom: data.roomId,
                    },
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
      });
    }
  },

};
