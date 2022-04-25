'use strict';

/**
 * Read the documentation (https://strapi.io/documentation/developer-docs/latest/development/backend-customization.html#core-controllers)
 * to customize this controller
 */

module.exports = {
  findMe: async ctx => {
    ctx.send(await strapi.query('job-seeker-informations').findOne({ user_id: ctx.state.user.id }));
  },
  getSkills: async ctx => {
    ctx.send(await strapi.query('user-has-skills').find({ user_id: ctx.state.user.id }, ['skill_id', 'id']));
  },
};
