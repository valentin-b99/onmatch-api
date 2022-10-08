'use strict';

/**
 * skill controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::skill.skill', ({ strapi }) => ({
  find: async ctx => {
    ctx.body = await strapi.query('api::skill.skill')
      .findMany({
        select: ['id', 'name'],
        populate: {
          icon: {
            select: ['id', 'url'],
          },
        },
        orderBy: 'name',
      });
  },
}));
