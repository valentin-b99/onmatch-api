'use strict';

const { getBodyParams } = require('../../../helper');
/**
 * experience controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::experience.experience', ({ strapi }) => ({
  jobSeekerFind: async ctx => {
    const { user } = ctx.state;

    ctx.body = await strapi.query('api::experience.experience')
      .findMany({
        where: {
          user: user.id,
        },
      });
  },
  jobSeekerCreate: async ctx => {
    const { user } = ctx.state;

    ctx.body = await strapi.query('api::experience.experience')
      .create({
        data: {
          ...getBodyParams(ctx.request.body, [
            'title',
            'description',
            'company',
            'city',
            'country',
            'isCurrent',
            'fromDate',
            'toDate',
          ]),
          user: user.id,
        },
      });
  },
  jobSeekerDelete: async ctx => {
    const { user } = ctx.state;
    const { id } = ctx.params;

    ctx.body = await strapi.query('api::experience.experience')
      .delete({
        where: {
          id: id,
          user: user.id,
        },
      });
  },
}));
