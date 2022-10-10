'use strict';

/**
 * job-offers.answer controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::job-offers.answer', ({ strapi }) => ({
  recruiterFind: async ctx => {
    const { id } = ctx.params;

    ctx.body = await strapi.query('api::job-offers.answer')
      .findMany({
        where: {
          jobOfferQuestion: id,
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
