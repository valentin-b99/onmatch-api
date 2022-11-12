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
        orderBy: {
          sort: 'asc',
        },
      });
  },
  jobSeekerUpdateSkills: async ctx => {
    const { user } = ctx.state;
    const { skills } = ctx.request.body;

    const userSkillsToDelete = await strapi.query('api::users.user-skill')
      .findMany({
        select: ['id'],
        where: {
          user: user.id,
        },
      });

    await strapi.query('api::users.user-skill')
      .deleteMany({
        where: {
          id: userSkillsToDelete.map(ustd => ustd.id),
        },
      });

    for (const skill of skills) {
      await strapi.query('api::users.user-skill')
        .create({
          data: {
            user: user.id,
            skill: skill.id,
            skillLevel: skill.skillLevel,
            sort: skill.sort,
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
        orderBy: {
          sort: 'asc',
        },
      });
  },
}));
