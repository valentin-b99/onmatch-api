'use strict';

/**
 * Read the documentation (https://strapi.io/documentation/developer-docs/latest/development/backend-customization.html#core-controllers)
 * to customize this controller
 */

module.exports = {
  addEducation: async ctx => {
    const user_id = ctx.state.user.id;
    const { info } = ctx.request.body;

    await strapi.query('educations').delete({ user: user_id });

    const res = await strapi.query('educations').create({
      user: user_id,
      title: info?.diploma?.[0]?.item ?? '',
      domain: info?.fieldOfStudy ?? '',
      school: info?.school ?? '',
      city: info?.city ?? '',
      current_school: info?.currentSchool ?? false,
      from_date: '2000-10-31',
      to_date: '2000-11-01',
    });
    ctx.send(res);
  },
  findMe: async ctx => {
    const user_id = ctx.state.user.id;

    const res = await strapi.query('educations').findOne({ user: user_id });
    ctx.send(res);
  },
};
