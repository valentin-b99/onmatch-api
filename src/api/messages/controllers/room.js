'use strict';

/**
 * messages.room controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::messages.room', ({ strapi }) => ({
  find: async ctx => {
    const { user } = ctx.state;
    const { search } = ctx.query;

    let rooms = await strapi.query('api::messages.room')
      .findMany({
        where: {
          users: user.id,
          messages: {
            $not: null,
          },
        },
        populate: {
          users: {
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
          messages: {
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
                  user: user.id,
                },
              },
            },
            orderBy: {
              createdAt: 'ASC',
            },
          },
        },
        orderBy: {
          updatedAt: 'DESC',
        },
      });

    if (search) {
      rooms = rooms.filter(room =>
        room.users.some(user =>
          `${user.userInformation.firstName} ${user.userInformation.lastName}`.toLowerCase()
            .includes(search.toLowerCase())
          || user.userInformation.title.toLowerCase().includes(search.toLowerCase())
          || user.userInformation.city.toLowerCase().includes(search.toLowerCase())
          || user.userInformation.country.toLowerCase().includes(search.toLowerCase())
        )
      );
    }

    ctx.body = rooms;
  },
  create: async ctx => {
    const { user } = ctx.state;
    const { uuid, users } = ctx.request.body;

    const roomExists = await strapi.query('api::messages.room')
      .findOne({
        where: {
          users: [user.id, ...users],
        },
      });

    if (roomExists) {
      ctx.body = roomExists;
    } else {
      ctx.created(await strapi.query('api::messages.room')
        .create({
          data: {
            users: [user.id, ...users],
            uuid,
          },
        }));
    }
  },
  findOne: async ctx => {
    const { user } = ctx.state;
    const { id } = ctx.params;

    const room = await strapi.query('api::messages.room')
      .findOne({
        where: {
          id,
          users: user.id,
        },
        populate: {
          users: {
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
              userNotificationTokens: true,
            },
          },
          messages: {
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
                  user: user.id,
                },
              },
            },
            orderBy: {
              createdAt: 'ASC',
            },
          },
        },
        orderBy: {
          updatedAt: 'DESC',
        },
      });

    const messagesUnRead = await strapi.query('api::messages.message')
      .findMany({
        where: {
          messageRoom: id,
          user: {
            $not: user.id,
          },
          messageReads: null,
        },
      });

    for (const message of messagesUnRead) {
      await strapi.query('api::messages.message-read')
        .create({
          data: {
            message: message.id,
            user: user.id,
          },
        });
    }

    ctx.body = room;
  },
  delete: async ctx => {
    const { id } = ctx.params;

    const roomMessages = await strapi.query('api::messages.message')
      .findMany({
        select: ['id'],
        where: {
          messageRoom: id,
        },
        populate: {
          messageReads: true,
        },
      });

    for (const message of roomMessages) {
      for (const messageRead of message.messageReads) {
        await strapi.query('api::messages.messageRead')
          .delete({
            where: {
              id: messageRead.id,
            },
          });
      }
      await strapi.query('api::messages.message')
        .delete({
          where: {
            id: message.id,
          },
        });
    }

    ctx.body = await strapi.query('api::messages.room')
      .delete({
        where: {
          id,
        },
      });
  },
  delete: async ctx => {
    const { id } = ctx.params;

    const roomMessages = await strapi.query('api::messages.message')
      .findMany({
        select: ['id'],
        where: {
          messageRoom: id,
        },
      });

    for (const message of roomMessages) {
      await strapi.query('api::messages.message')
        .delete({
          where: {
            id: message.id,
          },
        });
    }

    ctx.body = await strapi.query('api::messages.room')
      .delete({
        where: {
          id,
        },
      });
  },
}));
