'use strict';

/**
 * job-seeker-application controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::job-seeker-application.job-seeker-application', ({ strapi }) => ({
  recruiterFind: async ctx => {
    const { id } = ctx.params;
    const { search } = ctx.query;

    let where = { jobOffer: id };
    if (id === 'all') {
      const { user } = ctx.state;

      const company = await strapi.query('api::company.company')
        .findOne({
          select: ['id'],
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
      where = {
        jobOffer: jobOffers.map(jo => jo.id),
        status: ['waiting', 'pre_interview_viewed'],
      };
    }

    const jobSeekerApplications = await strapi.query('api::job-seeker-application.job-seeker-application')
      .findMany({
        where,
        populate: {
          user: {
            select: ['id', 'email'],
            populate: {
              userInformation: {
                populate: {
                  avatar: {
                    select: ['id', 'url'],
                  },
                },
              },
              userConnectionStatus: true,
              educations: true,
              experiences: true,
              userSkills: {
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
            },
          },
          jobOffer: {
            populate: {
              company: {
                populate: {
                  logo: {
                    select: ['id', 'url'],
                  },
                },
              },
              jobPositionTakings: true,
              jobSalary: true,
              jobOfferQuestions: true,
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
              jobContracts: true,
              jobSeekerOfferStatuses: true,
            },
          },
        },
        orderBy: 'updatedAt',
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
    const { search } = ctx.query;

    let applications = await strapi.query('api::job-seeker-application.job-seeker-application')
      .findMany({
        where: {
          user: user.id,
        },
        populate: {
          jobOffer: {
            populate: {
              company: {
                populate: {
                  logo: {
                    select: ['id', 'url'],
                  },
                },
              },
            },
          },
        },
        orderBy: {
          updatedAt: 'DESC',
        },
      });

    if (search) {
      applications = applications.filter(application =>
        application.jobOffer.title.toLowerCase().includes(search.toLowerCase())
        || application.jobOffer.description.toLowerCase().includes(search.toLowerCase())
        || application.jobOffer.company.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    ctx.body = applications;
  },
  jobSeekerFindOne: async ctx => {
    const { id } = ctx.params;
    const { user } = ctx.state;

    ctx.body = await strapi.query('api::job-seeker-application.job-seeker-application')
      .findOne({
        where: {
          user: user.id,
          id,
        },
        populate: {
          jobOffer: {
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
