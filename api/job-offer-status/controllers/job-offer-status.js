'use strict';

/**
 * Read the documentation
 * (https://strapi.io/documentation/developer-docs/latest/development/backend-customization.html#core-controllers)
 * to customize this controller
 */

module.exports = {
  create: async ctx => {
    const { job_offer, status } = ctx.request.body;
    const user = ctx.state.user.id;

    await strapi.query('job-offer-status').create({
      user: user,
      job_offer: job_offer,
      status: status,
    });

    await strapi.query('job-seeker-applications').create({ user: user, job_offer: job_offer });

    ctx.send('Success');
  },

  recruiterPatchStatus: async ctx => {
    const { id } = ctx.params;
    const { status } = ctx.request.body;

    await strapi.query('job-seeker-applications').update({ id: id }, { status: status });

    ctx.send('Success');
  },
};
