'use strict';

/**
 * company controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::company.company', ({ strapi }) => ({
  recruiterCreate: async ctx => {
    const { user } = ctx.state;
    const { name, logo, city, country } = ctx.request.body;

    ctx.created(await strapi.query('api::company.company')
      .create({
        data: {
          name,
          logo,
          city,
          country,
          user,
        },
      }));
  },
}));
