'use strict';

const { getBodyParams } = require('../../../helper');
/**
 * education controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::education.education', ({ strapi }) => ({
  jobSeekerFind: async ctx => {
    const { user } = ctx.state;

    ctx.body = await strapi.query('api::education.education')
      .findMany({
        where: {
          user: user.id,
        },
      });
  },
  jobSeekerCreate: async ctx => {
    const { user } = ctx.state;

    ctx.body = await strapi.query('api::education.education')
      .create({
        data: {
          ...getBodyParams(ctx.request.body, [
            'title',
            'domain',
            'school',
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

    ctx.body = await strapi.query('api::education.education')
      .delete({
        where: {
          id: id,
          user: user.id,
        },
      });
  },
}));
