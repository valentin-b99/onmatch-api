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
    const knex = strapi.db.connection;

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

    const jobOfferIds = await knex('job_offers')
      .whereNull('job_seeker_applications.id')
      .where('user_offer_statuses.status', '=', 'like')
      .leftJoin('job_seeker_applications_job_offer_links',
        'job_offers.id',
        'job_seeker_applications_job_offer_links.offer_id'
      )
      .leftJoin(
        'job_seeker_applications',
        'job_seeker_applications_job_offer_links.job_seeker_application_id',
        'job_seeker_applications.id'
      )
      .leftJoin('user_offer_statuses_job_offer_links', 'job_offers.id', 'user_offer_statuses_job_offer_links.offer_id')
      .leftJoin(
        'user_offer_statuses',
        'user_offer_statuses_job_offer_links.user_offer_status_id',
        'user_offer_statuses.id'
      )
      .select('job_offers.id')
      .limit(limit ?? 50)
      .then(res => res.map(jo => jo.id));

    ctx.body = await strapi.query('api::user-offer-status.user-offer-status')
      .findMany({
        where: {
          jobOffer: jobOfferIds,
        },
        populate: {
          jobOffer: true,
          user: {
            select: ['id'],
            populate: {
              userInformation: {
                populate: {
                  avatar: {
                    select: ['id', 'url'],
                  },
                },
              },
              userSkills: {
                populate: {
                  skill: {
                    populate: {
                      icon: {
                        select: ['id', 'url'],
                      },
                    },
                  },
                },
              },
              educations: true,
              experiences: true,
            },
          },
        },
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
