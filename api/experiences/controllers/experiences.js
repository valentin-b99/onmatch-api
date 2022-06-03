'use strict';

/**
 * Read the documentation (https://strapi.io/documentation/developer-docs/latest/development/backend-customization.html#core-controllers)
 * to customize this controller
 */

module.exports = {
  addExperience: async ctx => {
    const user_id = ctx.state.user.id;
    const { info } = ctx.request.body;

    await strapi.query('experiences').delete({ user: user_id });

    const res = await strapi.query('experiences').create({
      user: user_id,
      title: info?.titleOfFormation ?? '',
      company: info?.company ?? '',
      description: info?.description ?? '',
      city: info?.city ?? '',
      current_company: info?.currentCompany ?? false,
      form_date: '2000-10-31',
      to_date: '2000-11-01',
    });
    ctx.send(res);
  },
  findMe: async ctx => {
    const user_id = ctx.state.user.id;

    const res = await strapi.query('experiences').findOne({ user: user_id });
    ctx.send(res);
  },
};
