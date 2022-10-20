'use strict';

/**
 * users.user-connection-status controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::users.user-connection-status', ({ strapi }) => ({
  update: async ctx => {
    const { user } = ctx.state;
    const { status } = ctx.request.body;

    if (!['connected', 'idle', 'disconnected'].includes(status)) {
      return ctx.status = 400;
    }

    const currentUserStatus = await strapi.query('api::users.user-connection-status')
      .findOne({
        where: {
          user: user.id,
        },
      });

    ctx.body = await strapi.query('api::users.user-connection-status')
      .update({
        where: {
          user: user.id,
        },
        data: {
          status,
          ...(status !== 'connected' && currentUserStatus.status === 'connected'
            ? { lastConnectedAt: new Date() }
            : {}
          ),
        },
      });
  },
}));
