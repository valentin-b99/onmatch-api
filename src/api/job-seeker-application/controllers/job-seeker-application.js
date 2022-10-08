'use strict';

/**
 * job-seeker-application controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::job-seeker-application.job-seeker-application', ({ strapi }) => ({
  recruiterFind: async ctx => {
    const { id } = ctx.params;
    const { search } = ctx.query;

    const jobSeekerApplications = await strapi.query('api::job-seeker-application.job-seeker-application')
      .findMany({
        where: {
          jobOffer: id,
        },
        populate: {
          user: {
            populate: {
              userInformation: true,
              educations: true,
              experiences: true,
              userSkills: true,
            },
          },
        },
      });

    ctx.body = search
      ? jobSeekerApplications
        .filter(jobSeekerApplication =>
          jobSeekerApplication.jobOffer.title.toLowerCase().includes(search?.toLowerCase() ?? '')
        )
      : jobSeekerApplications;
  },
  recruiterUpdate: async ctx => {
    const { id } = ctx.params;
    const { status } = ctx.request.body;

    ctx.body = await strapi.query('api::job-seeker-application.job-seeker-application')
      .update({
        where: {
          id,
        },
        data: {
          status,
        },
      });
  },

  jobSeekerFind: async ctx => {
    const { user } = ctx.state;

    ctx.body = await strapi.query('api::job-seeker-application.job-seeker-application')
      .findMany({
        where: {
          user: user.id,
        },
        populate: {
          jobOffer: {
            company: {
              logo: {
                select: ['id', 'url'],
              },
            },
          },
        },
        orderBy: {
          updatedAt: 'DESC',
        },
      });
  },
  jobSeekerDelete: async ctx => {
    const { user } = ctx.state;
    const { id } = ctx.params;

    await strapi.query('api::job-seeker-application.job-seeker-application')
      .delete({
        where: {
          id,
          user: user.id,
        },
      });

    ctx.status = 200;
  },
}));
