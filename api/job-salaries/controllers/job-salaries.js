'use strict';

/**
 * Read the documentation
 * (https://strapi.io/documentation/developer-docs/latest/development/backend-customization.html#core-controllers)
 * to customize this controller
 */

module.exports = {
  create: async ctx => {
    const data = ctx.request.body;

    const res = await strapi.query('job-salaries').create({
      min: data.min,
      max: data.max,
    });
    ctx.send(res);
  },
};
