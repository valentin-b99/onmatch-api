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

    const updateUserConnectionStatus = async (userId, status) => {
      if (!userId) return null;

      const currentUserStatus = await strapi.query('api::users.user-connection-status')
        .findOne({
          where: {
            user: userId,
          },
        });

      return strapi.query('api::users.user-connection-status')
        .update({
          where: {
            user: userId,
          },
          data: {
            status,
            ...(status !== 'connected' && currentUserStatus?.status === 'connected'
              ? { lastConnectedAt: new Date() }
              : {}
            ),
          },
        });
    };

    if (io) {
      io.on('connection', socket => {
        strapi.log.warn('[Socket] a user connected');

        let userId = null;

        socket.on('set:user:id', async id => {
          userId = id;
          const userConnectionStatus = await updateUserConnectionStatus(userId, 'connected');
          if (userConnectionStatus) {
            socket.broadcast.emit('user:status:updated', { userId, userConnectionStatus });
          }
          strapi.log.warn(`[Socket] user id set to ${id} for socket ${socket.id}`);
        });

        socket.on('set:user:status:connected', async () => {
          const userConnectionStatus = await updateUserConnectionStatus(userId, 'connected');
          if (userConnectionStatus) {
            socket.broadcast.emit('user:status:updated', { userId, userConnectionStatus });
          }
        });

        socket.on('set:user:status:idle', async () => {
          const userConnectionStatus = await updateUserConnectionStatus(userId, 'idle');
          if (userConnectionStatus) {
            socket.broadcast.emit('user:status:updated', { userId, userConnectionStatus });
          }
        });

        socket.on('disconnect', async () => {
          const userConnectionStatus = await updateUserConnectionStatus(userId, 'disconnected');
          if (userConnectionStatus) {
            socket.broadcast.emit('user:status:updated', { userId, userConnectionStatus });
          }

          strapi.log.warn(`[Socket] user ${userId} disconnected`);
        });

        socket.on('messages:join', async data => socket.join(data.roomId));

        socket.on('messages:send', async data => {
          try {
            const room = await getRoom(data.roomId);

            if (room) {
              if (room.users.some(user => user.id === data.userId)) {
                const newMessage = await strapi.query('api::messages.message')
                  .create({
                    data: {
                      content: data.message,
                      user: data.userId,
                      messageRoom: data.roomId,
                    },
                    populate: {
                      user: {
                        select: ['id', 'email'],
                        populate: {
                          userInformation: {
                            populate: {
                              avatar: {
                                select: ['id', 'url'],
                              },
                            },
                          },
                          userConnectionStatus: true,
                        },
                      },
                      messageReads: {
                        where: {
                          user: data.userId,
                        },
                      },
                    },
                  });

                io.to(data.roomId).emit('messages:new', newMessage);
              } else {
                strapi.log.error('User not in room');
              }
            } else {
              strapi.log.error('Room not found');
            }
          } catch (err) {
            strapi.log.error(err);
          }
        });

        socket.on('messages:new:read', async ({ messageId, userId }) => {
          await strapi.query('api::messages.message-read')
            .create({
              data: {
                message: messageId,
                user: userId,
              },
            });
        });

        socket.on('offer', async data =>  {
          try {
            strapi.log.warn('offer', data);
            io.to(data.messageRoomId).emit('offerCall', {
              data: data,
            });
          } catch (err) {
            strapi.log.error(err);
          }
        });

        socket.on('answer', async data =>  {
          try {
            strapi.log.warn('answer', data);
            io.to(data.messageRoomId).emit('answerCall', {
              data: data,
            });
          } catch (err) {
            strapi.log.error(err);
          }
        });

        socket.on('sendOfferIceCandidate', async data => {
          try {
            strapi.log.warn('sendOfferIceCandidate', data);
            io.to(data.messageRoomId).emit('answerIceCandidate', {
              data: data,
            });
          } catch (err) {
            strapi.log.error(err);
          }
        });

        socket.on('sendAnswerIceCandidate', async data => {
          try {
            strapi.log.warn('sendAnswerIceCandidate', data);
            io.to(data.messageRoomId).emit('answerIceCandidateInitCall', {
              data: data,
            });
          } catch (err) {
            strapi.log.error(err);
          }
        });

        socket.on('sendEndCallHost', async data => {
          try {
            strapi.log.warn('sendEndCallHost', data);
            io.to(data.messageRoomId).emit('endCallHost');
          } catch (err) {
            strapi.log.error(err);
          }
        });

        socket.on('sendEndCallReceiver', async data => {
          try {
            strapi.log.warn('sendEndCallReceiver', data);
            io.to(data.messageRoomId).emit('endCallReceiver');
          } catch (err) {
            strapi.log.error(err);
          }
        });
      });
    }
  },

};
