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
    let io = require("socket.io")(strapi.server.httpServer, {
      cors: { // cors setup
        origin: 'http://localhost:3000', // TODO env var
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
          users: {
            populate: {
              userInformation: true
            }
          },
        }
      });

    const userIsInRoom = (userId, room) => {
      console.log(userId, room)
      for (const user of room.users) {
        if (user.id === userId) {
          return true;
        }
      }
      return false;
    };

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
                console.error(data)
                const newMessage = await strapi.query('api::message.message')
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
