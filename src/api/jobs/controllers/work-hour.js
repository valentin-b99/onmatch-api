'use strict';

/**
 * jobs.work-hour controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::jobs.work-hour', ({ strapi }) => ({
  find: async ctx => {
    ctx.body = await strapi.query('api::jobs.work-hour')
      .findMany();
  },
}));
