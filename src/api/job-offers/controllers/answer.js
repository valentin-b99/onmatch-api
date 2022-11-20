'use strict';

/**
 * job-offers.answer controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::job-offers.answer', ({ strapi }) => ({
  answerFind: async ctx => {
    const { applicationId, questionId } = ctx.params;

    ctx.body = await strapi.query('api::job-offers.answer')
      .findMany({
        where: {
          jobSeekerApplication: applicationId,
          jobOfferQuestion: questionId,
        },
        populate: {
          jobOfferQuestion: true,
          video: {
            select: ['id', 'url'],
          },
        },
      });
  },

  jobSeekerCreate: async ctx => {
    const { id } = ctx.params;
    const { jobSeekerApplication, video } = ctx.request.body;

    ctx.created(await strapi.query('api::job-offers.answer')
      .create({
        data: {
          jobOfferQuestion: id,
          jobSeekerApplication,
          video,
        },
      }));
  },
}));
