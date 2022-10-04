'use strict';

const { getBodyParams } = require('../../../helper');

/**
 * users.user-information controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::users.user-information', ({ strapi }) => ({
  userInformationUpdate: async ctx => {
    const { user } = ctx.state;

    const userInformation = await strapi.query('api::users.user-information')
      .findOne({
        where: {
          user: user.id,
        },
      });

    const bodyParams = getBodyParams(ctx.request.body, [
      'firstName',
      'lastName',
      'birthDate',
      'city',
      'country',
      'phone',
      'title',
      'description',
      'avatar',
      'createCvEducationCompleted',
      'createCvExperienceCompleted',
    ]);

    if (userInformation) {
      ctx.body = await strapi.query('api::users.user-information')
        .update({
          where: {
            user: user.id,
          },
          data: bodyParams,
          populate: {
            avatar: {
              select: ['id', 'url'],
            },
          },
        });
    } else {
      ctx.created(await strapi.query('api::users.user-information')
        .create({
          data: {
            user: user.id,
            ...bodyParams,
          },
          populate: {
            avatar: {
              select: ['id', 'url'],
            },
          },
        }));
    }
  },

  jobSeekerFindOne: async ctx => {
    const { user } = ctx.state;

    ctx.body = await strapi.query('plugin::users-permissions.user')
      .findOne({
        select: ['id', 'email'],
        where: {
          id: user.id,
          type: 'job_seeker',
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
  jobSeekerUpdate: async ctx => {
    const { user } = ctx.state;
    const { jobContracts, jobWorkHours, jobSeekerSalary } = ctx.request.body;

    const currentJobSeekerSalary = await strapi.query('api::jobs.salary')
      .findOne({
        where: {
          user: user.id,
        },
      });

    if (!currentJobSeekerSalary) {
      await strapi.query('api::jobs.salary')
        .create({
          data: {
            min: jobSeekerSalary.min,
            max: jobSeekerSalary.max,
            user: user.id,
          },
        });
    } else {
      await strapi.query('api::jobs.salary')
        .update({
          where: {
            user: user.id,
          },
          data: {
            min: jobSeekerSalary.min,
            max: jobSeekerSalary.max,
          },
        });
    }

    await strapi.query('plugin::users-permissions.user')
      .update({
        where: {
          id: user.id,
        },
        data: {
          jobContracts,
          jobWorkHours,
        },
      });

    ctx.body = await strapi.query('plugin::users-permissions.user')
      .findOne({
        select: ['id', 'email'],
        where: {
          id: user.id,
          type: 'job_seeker',
        },
        populate: {
          jobContracts: true,
          jobWorkHours: true,
          jobSeekerSalary: true,
        },
      });
  },

  recruiterFindOne: async ctx => {
    const { user } = ctx.state;

    ctx.body = await strapi.query('plugin::users-permissions.user')
      .findOne({
        select: ['id', 'email'],
        where: {
          id: user.id,
          type: 'recruiter',
        },
        populate: {
          recruiterCompany: {
            populate: {
              logo: {
                select: ['id', 'url'],
              },
            },
          },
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
              userInformation: {
                populate: {
                  avatar: {
                    select: ['id', 'url'],
                  },
                },
              },
              userSkills: true,
              educations: true,
              experiences: true,
            },
          },
        },
        limit: limit ?? 50,
      });
  },
  recruiterCvTheque: async ctx => {
    ctx.body = await strapi.query('plugin::users-permissions.user')
      .findMany({
        select: ['id', 'email'],
        where: {
          type: 'job_seeker',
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
  recruiterFindCv: async ctx => {
    const { id } = ctx.params;

    ctx.body = await strapi.query('plugin::users-permissions.user')
      .findOne({
        select: ['id', 'email'],
        where: {
          id: id,
          type: 'job_seeker',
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
}));
