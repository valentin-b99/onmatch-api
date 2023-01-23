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
      await strapi.query('api::users.user-connection-status')
        .create({
          data: {
            user: user.id,
            status: 'connected',
            lastConnectedAt: null,
          },
        });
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
          userInformation: {
            populate: {
              avatar: {
                select: ['id', 'url'],
              },
            },
          },
          userConnectionStatus: true,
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

    const jobApplicationIds = await knex('job_offers')
      .leftJoin('job_offers_company_links',
        'job_offers.id',
        'job_offers_company_links.offer_id'
      )
      .leftJoin('job_seeker_applications_job_offer_links',
        'job_offers.id',
        'job_seeker_applications_job_offer_links.offer_id'
      )
      .leftJoin(
        'job_seeker_applications',
        'job_seeker_applications_job_offer_links.job_seeker_application_id',
        'job_seeker_applications.id'
      )
      .select('job_seeker_applications.id')
      .where('job_offers_company_links.company_id', '=', company.id)
      .where('job_seeker_applications.status', '=', 'waiting')
      .where('job_offers.is_active', '=', 1)
      .limit(limit ?? 50)
      .then(res => res.map(jo => jo.id));

    ctx.body = await strapi.query('api::job-seeker-application.job-seeker-application')
      .findMany({
        where: {
          id: jobApplicationIds,
        },
        populate: {
          jobOffer: true,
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
              educations: true,
              experiences: true,
            },
          },
        },
      });
  },
  recruiterCvTheque: async ctx => {
    const { search } = ctx.query;

    let cvs = await strapi.query('plugin::users-permissions.user')
      .findMany({
        select: ['id', 'email'],
        where: {
          type: 'job_seeker',
          userInformation: {
            $not: null,
          },
        },
        populate: {
          userInformation: {
            populate: {
              avatar: {
                select: ['id', 'url'],
              },
            },
          },
          userConnectionStatus: true,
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
          educations: true,
          experiences: true,
          jobSeekerApplications: true,
          jobContracts: true,
          jobWorkHours: true,
          jobSeekerSalary: true,
        },
      });

    if (search) {
      cvs = cvs.filter(user =>
        `${user.userInformation.firstName} ${user.userInformation.lastName}`.toLowerCase()
          .includes(search.toLowerCase())
        || user.userInformation.title.toLowerCase().includes(search.toLowerCase())
        || user.userInformation.city.toLowerCase().includes(search.toLowerCase())
        || user.userInformation.country.toLowerCase().includes(search.toLowerCase())
      );
    }

    ctx.body = cvs;
  },
  recruiterFindCv: async ctx => {
    const { id } = ctx.params;

    ctx.body = await strapi.query('plugin::users-permissions.user')
      .findOne({
        select: ['id', 'email'],
        where: {
          id,
          type: 'job_seeker',
        },
        populate: {
          userInformation: {
            populate: {
              avatar: {
                select: ['id', 'url'],
              },
            },
          },
          userConnectionStatus: true,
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
          educations: true,
          experiences: true,
          jobSeekerApplications: {
            populate: {
              jobOffer: {
                populate: {
                  jobOfferQuestions: true,
                  jobContracts: true,
                  jobPositionTakings: true,
                  jobSalary: true,
                  jobOfferSkill: {
                    populate: {
                      skills: {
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
          },
          jobContracts: true,
          jobWorkHours: true,
          jobSeekerSalary: true,
        },
      });
  },
}));
