'use strict';

/**
 * messages.message controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::messages.message', ({ strapi }) => ({
  find: async ctx => {
    const { user } = ctx.state;
    const { id } = ctx.params;

    const room = await strapi.query('api::messages.room')
      .findOne({
        where: {
          id,
          users: user.id,
        },
      });

    if (!room) {
      ctx.status = 401;
    } else {
      ctx.body = await strapi.query('api::messages.message')
        .findMany({
          where: {
            messageRoom: id,
          },
        });
    }
  },
  create: async ctx => {
    const { user } = ctx.state;
    const { content } = ctx.request.body;

    ctx.created(await strapi.query('api::messages.message')
      .create({
        data: {
          user: user.id,
          content,
        },
      }));
  },
}));
