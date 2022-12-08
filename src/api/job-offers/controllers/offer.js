'use strict';

/**
 * job-offers.offer controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::job-offers.offer', ({ strapi }) => ({
  recruiterFind: async ctx => {
    const { user } = ctx.state;
    const { search } = ctx.query;

    const company = await strapi.query('api::company.company')
      .findOne({
        select: ['id'],
        where: {
          user: user.id,
        },
      });

    ctx.body = await strapi.query('api::job-offers.offer')
      .findMany({
        where: {
          $and: [
            {
              company: company.id,
            },
            (search ? {
              $or: [
                {
                  title: {
                    $containsi: search,
                  },
                },
                {
                  description: {
                    $containsi: search,
                  },
                },
              ],
            } : {}),
          ],
        },
        populate: {
          jobOfferQuestions: true,
          jobContracts: true,
          jobPositionTakings: true,
          jobSalary: true,
          jobOfferSkills: {
            populate: {
              skill: {
                populate: {
                  icon: {
                    select: ['id', 'url'],
                  },
                },
              },
              skillLevel: true,
            },
            orderBy: {
              sort: 'asc',
            },
          },
          company: {
            populate: {
              logo: {
                select: ['id', 'url'],
              },
            },
          },
        },
      });
  },
  recruiterCreate: async ctx => {
    const { user } = ctx.state;
    const { jobOffer, jobSalary, jobOfferQuestions, jobContracts, jobPositionTakings, skills } = ctx.request.body;

    const company = await strapi.query('api::company.company')
      .findOne({
        select: ['id'],
        where: {
          user: user.id,
        },
      });


    const jobSalaryCreated = await strapi.query('api::jobs.salary')
      .create({
        data: {
          min: jobSalary.min,
          max: jobSalary.max,
        },
      });


    const jobOfferCreated = await strapi.query('api::job-offers.offer')
      .create({
        data: {
          ...jobOffer,
          company: company.id,
          jobSalary: jobSalaryCreated.id,
          jobContracts,
          jobPositionTakings,
        },
      });

    for (const skill of skills) {
      await strapi.query('api::job-offers.job-offer-skill')
        .create({
          data: {
            jobOffer: jobOfferCreated.id,
            skill: skill.id,
            skillLevel: skill.skillLevel,
            sort: skill.sort,
          },
        });
    }

    for (const jobOfferQuestion of jobOfferQuestions) {
      await strapi.query('api::job-offers.question')
        .create({
          data: {
            ...jobOfferQuestion,
            jobOffer: jobOfferCreated.id,
          },
        });
    }

    ctx.body = await strapi.query('api::job-offers.offer')
      .findOne({
        where: {
          id: jobOfferCreated.id,
        },
        populate: {
          jobOfferQuestions: true,
          jobContracts: true,
          jobPositionTakings: true,
          jobSalary: true,
          jobOfferSkills: {
            populate: {
              skill: {
                populate: {
                  icon: {
                    select: ['id', 'url'],
                  },
                },
              },
              skillLevel: true,
            },
            orderBy: {
              sort: 'asc',
            },
          },
          company: {
            populate: {
              logo: {
                select: ['id', 'url'],
              },
            },
          },
        },
      });
  },
  recruiterUpdate: async ctx => {
    const { id } = ctx.params;

    ctx.body = await strapi.query('api::job-offers.offer')
      .update({
        where: {
          id,
        },
        data: ctx.request.body,
      });
  },
  recruiterDelete: async ctx => {
    const { id } = ctx.params;

    await strapi.query('api::job-offers.question')
      .delete({
        where: {
          jobOffer: id,
        },
      });

    await strapi.query('api::jobs.salary')
      .delete({
        where: {
          jobOffer: id,
        },
      });

    await strapi.query('api::job-offers.offer')
      .delete({
        where: {
          id,
        },
      });

    ctx.status = 200;
  },

  jobSeekerFind: async ctx => {
    const { user } = ctx.state;
    const { limit } = ctx.query;
    const knex = strapi.db.connection;

    const jobOfferIds = await knex('job_offers')
      .leftJoin('user_offer_statuses_job_offer_links', 'job_offers.id', 'user_offer_statuses_job_offer_links.offer_id')
      .leftJoin(
        'user_offer_statuses_user_links',
        'user_offer_statuses_user_links.user_offer_status_id',
        'user_offer_statuses_job_offer_links.user_offer_status_id'
      )
      .select('job_offers.id')
      .whereNull('user_offer_statuses_job_offer_links.offer_id')
      .orWhere('user_offer_statuses_user_links.user_id', '!=', user.id)
      .limit(limit ?? 50)
      .then(res => res.map(jo => jo.id));

    ctx.body = await strapi.query('api::job-offers.offer')
      .findMany({
        where: {
          id: jobOfferIds,
          isActive: true,
        },
        populate: {
          jobOfferQuestions: true,
          jobContracts: true,
          jobPositionTakings: true,
          jobSalary: true,
          jobOfferSkills: {
            populate: {
              skill: {
                populate: {
                  icon: {
                    select: ['id', 'url'],
                  },
                },
              },
              skillLevel: true,
            },
            orderBy: {
              sort: 'asc',
            },
          },
          company: {
            populate: {
              logo: {
                select: ['id', 'url'],
              },
            },
          },
        },
      });
  },

  findOne: async ctx => {
    const { id } = ctx.params;
    const { user } = ctx.state;

    ctx.body = await strapi.query('api::job-offers.offer')
      .findOne({
        where: {
          id,
        },
        populate: {
          jobOfferQuestions: true,
          jobContracts: true,
          jobPositionTakings: true,
          jobSalary: true,
          jobOfferSkills: {
            populate: {
              skill: {
                populate: {
                  icon: {
                    select: ['id', 'url'],
                  },
                },
              },
              skillLevel: true,
            },
            orderBy: {
              sort: 'asc',
            },
          },
          company: {
            populate: {
              logo: {
                select: ['id', 'url'],
              },
            },
          },
          jobSeekerApplications: {
            where: {
              user: user.id,
            },
          },
        },
      });
  },
}));
