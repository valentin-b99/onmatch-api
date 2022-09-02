'use strict';

/**
 * jobs.contract controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::jobs.contract', ({ strapi }) => ({
  find: async ctx => {
    ctx.body = await strapi.query('api::jobs.contract')
      .findMany();
  },
}));
