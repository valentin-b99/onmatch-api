'use strict';

/**
 * experience controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::experience.experience', ({ strapi }) => ({
  jobSeekerFind: async ctx => {
    const { user } = ctx.state;

    ctx.body = await strapi.query('api::experience.experience')
      .findMany({
        where: {
          user: user.id,
        },
      });
  },
  jobSeekerUpdate: async ctx => {
    const { user } = ctx.state;
    const { title, description, company, city, country, isCurrent, fromDate, toDate } = ctx.request.body;

    await strapi.query('api::experience.experience').delete({ user: user.id });

    ctx.modified(await strapi.query('api::experience.experience')
      .create({
        data: {
          user: user.id,
          title,
          description,
          company,
          city,
          country,
          isCurrent,
          fromDate,
          toDate,
        },
      }));
  },
}));
