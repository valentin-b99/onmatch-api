'use strict';

/**
 * Read the documentation (https://strapi.io/documentation/developer-docs/latest/development/backend-customization.html#core-controllers)
 * to customize this controller
 */

module.exports = {
  findOne: async ctx => {
    const { id } = ctx.params;

    const res = await strapi.query('user-informations').findOne({ user: id });
    ctx.send(res);
  },
};
