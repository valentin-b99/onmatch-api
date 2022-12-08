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

    if (!['like', 'unlike', 'super_like'].includes(status)) {
      return ctx.unauthorize('unknown status given');
    }

    const jobOfferStatus = await strapi.query('api::user-offer-status.user-offer-status')
      .create({
        data: {
          user: user.id,
          jobOffer: id,
          status,
        },
      });

    let jobSeekerApplication = null;
    if (status !== 'unlike') {
      jobSeekerApplication = await strapi.query('api::job-seeker-application.job-seeker-application')
        .create({
          data: {
            user: user.id,
            jobOffer: id,
          },
        });
    }

    ctx.created({
      jobOfferStatus,
      jobSeekerApplication,
    });
  },
}));
