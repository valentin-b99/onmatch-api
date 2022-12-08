'use strict';

/**
 * skills.skill controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::skills.skill', ({ strapi }) => ({
  find: async ctx => {
    ctx.body = await strapi.query('api::skills.skill')
      .findMany({
        select: ['id', 'name'],
        populate: {
          icon: {
            select: ['id', 'url'],
          },
          skillLevels: true,
        },
        orderBy: 'name',
      });
  },
}));
