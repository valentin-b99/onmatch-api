'use strict';

const { getBodyParams } = require('../../../helper');
/**
 * company controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::company.company', ({ strapi }) => ({
  recruiterUpdate: async ctx => {
    const { user } = ctx.state;

    const company = await strapi.query('api::company.company')
      .findOne({
        where: {
          user: user.id,
        },
      });

    const bodyParams = getBodyParams(ctx.request.body, [
      'name',
      'logo',
      'city',
      'country',
    ]);

    if (company) {
      ctx.body = await strapi.query('api::company.company')
        .update({
          where: {
            user: user.id,
          },
          data: bodyParams,
        });
    } else {
      ctx.created(await strapi.query('api::company.company')
        .create({
          data: {
            ...bodyParams,
            user: user.id,
          },
        }));
    }
  },
}));
