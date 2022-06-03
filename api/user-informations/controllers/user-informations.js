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
  addUserInfo: async ctx => {
    const user_id = ctx.state.user.id;
    const { info } = ctx.request.body;

    const userInfo = await strapi.query('user-informations').find({ user: user_id });

    if (userInfo?.length !== 0)
      await strapi.query('user-informations').delete({ user: user_id });

    const res = await strapi.query('user-informations').create({
      user: user_id,
      first_name: info?.firstName ?? '',
      last_name: info?.lastName ?? '',
      country: info?.country ?? '',
      city: info?.city ?? '',
      phone: info?.phoneNumber ?? '',
      avatar: info?.avatar ?? 14,
      birth_date: new Date(),
      title: info?.title ?? '',
      description: info?.description ?? '',
    });

    ctx.send(res);
  },
  findMe: async ctx => {
    const user_id = ctx.state.user.id;

    const userInfo = await strapi.query('user-informations').findOne({ user: user_id });

    ctx.send(userInfo);
  },
  confirmUser: async ctx => {
    const user_id = ctx.state.user.id;
    const body = ctx.request.body;

    console.log(body);
    const userInfo = await strapi.query('user', 'users-permissions').update(
      { id: user_id },
      { confirmed: body.confirmed },
    );
    ctx.send(userInfo);
  },
};
