'use strict';

/**
 * jobs.position-taking controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::jobs.position-taking', ({ strapi }) => ({
  find: async ctx => {
    ctx.body = await strapi.query('api::jobs.position-taking')
      .findMany();
  },
}));
