'use strict';

/**
 * Read the documentation
 * (https://strapi.io/documentation/developer-docs/latest/development/backend-customization.html#core-controllers)
 * to customize this controller
 */

module.exports = {
  create: async ctx => {
    const user_id = ctx.state.user.id;
    const { data } = ctx.request.body;

    await strapi.query('user-has-job-contracts').delete({
      user: user_id,
    });

    const result = await strapi.query('user-has-job-contracts').create({
      user: user_id,
      job_contract: data.jobContractsId,
    });
    ctx.send(result);
  },
  deleteAll: async ctx => {
    const user_id = ctx.state.user.id;

    const result = await strapi.query('user-has-job-contracts').delete({
      user: user_id,
    });

    ctx.send(result);
  },
  findMe: async ctx => {
    const user_id = ctx.state.user.id;

    const result = await strapi.query('user-has-job-contracts').find({
      user: user_id,
    });

    ctx.send(result);
  },
};
