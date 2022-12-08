'use strict';

/**
 * users.user-notification-token controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::users.user-notification-token', ({ strapi }) => ({
  create: async ctx => {
    const { user } = ctx.state;
    const { token } = ctx.request.body;

    const alreadyExist = await strapi.query('api::users.user-notification-token')
      .findOne({
        where: {
          token,
          user: user.id,
        },
      });

    if (!alreadyExist) {
      ctx.body = await strapi.query('api::users.user-notification-token')
        .create({
          data: {
            token,
            user: user.id,
          },
        });
    } else {
      ctx.body = alreadyExist;
    }
  },
}));
