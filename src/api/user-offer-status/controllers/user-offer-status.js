'use strict';

/**
 * user-offer-status controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::user-offer-status.user-offer-status', ({ strapi }) => ({
  create: async ctx => {
    const { user } = ctx.state;
    const { id } = ctx.params;
    const { status } = ctx.request.body;

    ctx.created({
      jobOfferStatus: await strapi.query('api::user-offer-status.user-offer-status')
        .create({
          data: {
            user: user.id,
            jobOffer: id,
            status,
          },
        }),
      jobSeekerApplication: await strapi.query('api::job-seeker-application.job-seeker-application')
        .create({
          data: {
            user: user.id,
            jobOffer: id,
          },
        }),
    });
  },
}));
