'use strict';

/**
 * users.user-skill controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::users.user-skill', ({ strapi }) => ({
  jobSeekerFindSkills: async ctx => {
    const { user } = ctx.state;

    ctx.body = await strapi.query('api::users.user-skill')
      .findMany({
        where: {
          user: user.id,
        },
        populate: {
          skill: {
            populate: {
              icon: true,
            },
          },
          skillLevel: true,
        },
      });
  },
  jobSeekerUpdateSkills: async ctx => {
    const { user } = ctx.state;
    const { skills } = ctx.request.body;

    await strapi.query('api::users.user-skill')
      .delete({
        where: {
          user: user.id,
        },
      });

    for (const skill of skills) {
      await strapi.query('api::users.user-skill')
        .create({
          data: {
            user: user.id,
            skill: skill.id,
            skillLevel: skill.skillLevel,
          },
        });
    }

    ctx.body = await strapi.query('api::users.user-skill')
      .findMany({
        where: {
          user: user.id,
        },
        populate: {
          skill: {
            populate: {
              icon: true,
            },
          },
          skillLevel: true,
        },
      });
  },
}));
