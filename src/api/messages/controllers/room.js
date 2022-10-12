'use strict';

/**
 * messages.room controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::messages.room', ({ strapi }) => ({
  find: async ctx => {
    const { user } = ctx.state;

    ctx.body = await strapi.query('api::messages.room')
      .findMany({
        where: {
          users: user.id,
        },
        populate: {
          users: {
            populate: {
              userInformation: {
                populate: {
                  avatar: {
                    select: ['id', 'url'],
                  },
                },
              },
            },
          },
          messages: {
            populate: {
              user: {
                populate: {
                  userInformation: {
                    populate: {
                      avatar: {
                        select: ['id', 'url'],
                      },
                    },
                  },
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
  },
  create: async ctx => {
    const { uuid, users } = ctx.request.body;

    ctx.created(await strapi.query('api::messages.room')
      .create({
        data: {
          users,
          uuid,
        },
      }));
  },
  findOne: async ctx => {
    const { user } = ctx.state;
    const { id } = ctx.params;

    ctx.body = await strapi.query('api::messages.room')
      .findOne({
        where: {
          id,
          users: user.id,
        },
        populate: {
          messages: {
            populate: {
              user: {
                populate: {
                  userInformation: {
                    populate: {
                      avatar: {
                        select: ['id', 'url'],
                      },
                    },
                  },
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
  },
}));
