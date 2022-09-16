'use strict';

/**
 * Read the documentation
 * (https://strapi.io/documentation/developer-docs/latest/development/backend-customization.html#core-controllers)
 * to customize this controller
 */

module.exports = {
  findOne: async ctx => {
    const id = ctx.params.id;

    const res = await strapi.query('user-status').findOne({ user: id });
    ctx.send(res);
  },

  update: async ctx => {
    const user_id = ctx.state.user.id;
    const { status } = ctx.request.body.data;

    const res = await strapi.query('user-status').update({ user: user_id }, { status: status });
    ctx.send(res);
  },
};
