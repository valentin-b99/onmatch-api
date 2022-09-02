'use strict';

/**
 * education controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::education.education', ({ strapi }) => ({
  jobSeekerFind: async ctx => {
    const { user } = ctx.state;

    ctx.body = await strapi.query('api::education.education')
      .findMany({
        where: {
          user: user.id,
        },
      });
  },
  jobSeekerUpdate: async ctx => {
    const { user } = ctx.state;
    const { title, domain, school, city, country, isCurrent, fromDate, toDate } = ctx.request.body;

    await strapi.query('api::education.education').delete({ user: user.id });

    ctx.modified(await strapi.query('api::education.education')
      .create({
        data: {
          user: user.id,
          title,
          domain,
          school,
          city,
          country,
          isCurrent,
          fromDate,
          toDate,
        },
      }));
  },
}));
