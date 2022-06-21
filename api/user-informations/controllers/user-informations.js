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
    const data = ctx.request.body;
    console.log(data)

    const userInfo = await strapi.query('user-informations').find({ user: user_id });

    if (userInfo?.length !== 0)
      await strapi.query('user-informations').delete({ user: user_id });

    const res = await strapi.query('user-informations').create({
      user: user_id,
      first_name: data?.firstName ?? '',
      last_name: data?.lastName ?? '',
      country: data?.country ?? '',
      city: data?.city ?? '',
      phone: data?.phoneNumber ?? '',
      avatar: data?.avatar ?? 14,
      birth_date: data?.birthDate ?? new Date(),
      title: data?.title ?? '',
      description: data?.description ?? '',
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
