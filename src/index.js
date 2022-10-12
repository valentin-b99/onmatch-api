'use strict';


module.exports = {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/*{ strapi }*/) { },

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
    //strapi.server.httpServer is the new update for Strapi V4
    let io = require('socket.io')(strapi.server.httpServer, {
      cors: { // cors setup
        origin: process.env.MESSAGE_SOCKET_CORS_ORIGIN_ACCEPTED,
        methods: ['GET', 'POST'],
        allowedHeaders: ['Content-Type', 'Authorization'],
        credentials: true,
      },
    });
    const getRoom = async id => await strapi.query('api::messages.room')
      .findOne({
        where: {
          id,
        },
        populate: {
          users: true,
        },
      });

    if (io) {
      io.on('connection', socket => {
        strapi.log.warn('[Socket] a user connected');
        socket.on('disconnect', () => strapi.log.warn('[Socket] user disconnected'));

        socket.on('join', async data => socket.join(data.roomId));

        socket.on('sendMessage', async (data, callback) => {
          try {
            const room = await getRoom(data.roomId);

            if (room) {
              if (room.users.some(user => user.id ===data.userId)) {
                console.error(data);
                const newMessage = await strapi.query('api::messages.message')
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
                  updatedAt: newMessage.updatedAt,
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
