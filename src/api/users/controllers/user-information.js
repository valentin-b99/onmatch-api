'use strict';

/**
 * users.user-information controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::users.user-information', ({ strapi }) => ({
  jobSeekerFindOne: async ctx => {
    const { user } = ctx.state.user;

    ctx.body = await strapi.query('plugin::users-permissions.user')
      .findOne({
        where: {
          id: user.id,
        },
        populate: {
          userInformation: true,
          userSkills: {
            populate: {
              skill: true,
            },
          },
          educations: true,
          experiences: true,
          jobSeekerApplications: true,
          jobContracts: true,
          jobWorkHours: true,
          jobSeekerSalary: true,
        },
      });
  },

  recruiterFind: async ctx => {
    const { user } = ctx.state;
    const { limit } = ctx.query;

    const company = await strapi.query('api::company.company')
      .findOne({
        where: {
          user: user.id,
        },
      });

    const jobOffers = await strapi.query('api::job-offers.offer')
      .findMany({
        select: ['id'],
        where: {
          company: company.id,
        },
      });

    ctx.body = await strapi.query('api::job-seeker-application.job-seeker-application')
      .findMany({
        where: {
          jobOffer: jobOffers.map(jo => jo.id),
          status: 'waiting',
        },
        populate: {
          user: {
            populate: {
              userInformation: true,
              userSkills: true,
              educations: true,
              experiences: true,
            },
          },
        },
        limit: limit ?? 50,
      });
  },
}));
