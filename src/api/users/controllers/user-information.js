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
    ]);

    if (userInformation) {
      ctx.body = await strapi.query('api::users.user-information')
        .update({
          where: {
            user: user.id,
          },
          data: bodyParams,
        });
    } else {
      ctx.created(await strapi.query('api::users.user-information')
        .create({
          data: {
            user: user.id,
            ...bodyParams,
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

    ctx.body  = await strapi.query('plugin::users-permissions.user')
      .update({
        where: {
          id: user.id,
        },
        data: getBodyParams(ctx.request.body, [
          'userSkills',
          'educations',
          'experiences',
          'jobSeekerApplications',
          'jobContracts',
          'jobWorkHours',
          'jobSeekerSalary',
        ]),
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
}));
