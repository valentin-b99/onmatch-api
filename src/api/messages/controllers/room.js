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
          messages: {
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
    const { user } = ctx.state;
    const { uuid } = ctx.request.body;

    ctx.created(await strapi.query('api::messages.room')
      .create({
        data: {
          user: user.id,
          uuid,
        },
      }));
  },
}));
