'use strict';

/**
 * Read the documentation (https://strapi.io/documentation/developer-docs/latest/development/backend-customization.html#core-controllers)
 * to customize this controller
 */

module.exports = {
  create: async ctx => {
    const user_id = ctx.state.user.id;
    const { data } = ctx.request.body;

    const alreadyExist = await strapi.query('user-notification-token').findOne({
      token: data.token,
    });

    if (alreadyExist === null) {
      const result = await strapi.query('user-notification-token').create({
        ...data,
        user: user_id,
      });
      ctx.send(result);
    } else {
      await strapi.query('user-notification-token').delete({
        token: data.token,
      });
      const result = await strapi.query('user-notification-token').create({
        ...data,
        user: user_id,
      });
      ctx.send(result);
    }
  },
  update: async ctx => {
    const { id } = ctx.params;
    const { data } = ctx.request.body;

    await strapi.query('user-notification-token').update({ id: id }, data);
    ctx.send('Success');
  },
};
