'use strict';

/**
 * Read the documentation
 * (https://strapi.io/documentation/developer-docs/latest/development/backend-customization.html#core-controllers)
 * to customize this controller
 */

module.exports = {
  create: async ctx => {
    const user_id = ctx.state.user.id;
    const { data } = ctx.request.body;

    const result = await strapi.query('user-has-skills').create({
      user: user_id,
      skill: data.id,
      common: data?.common ?? false,
    });
    ctx.send(result);
  },
  deleteAll: async ctx => {
    const user_id = ctx.state.user.id;

    const result = await strapi.query('user-has-skills').delete({
      user: user_id,
    });

    ctx.send(result);
  },
};
