'use strict';

/**
 * job-offers.offer controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::job-offers.offer', ({ strapi }) => ({
  recruiterFind: async ctx => {
    const { user } = ctx.state;
    const { search } = ctx.query;

    const company = await strapi.query('api::company.company')
      .findOne({
        select: ['id'],
        where: {
          user: user.id,
        },
      });

    ctx.body = await strapi.query('api::job-offers.offer')
      .findMany({
        where: {
          company: company.id,
          title: {
            $containsi: search,
          },
        },
        populate: {
          jobOfferQuestions: true,
          jobContracts: true,
          jobPositionTakings: true,
          jobSalary: true,
          skills: true,
          company: true,
        },
      });
  },
  recruiterCreate: async ctx => {
    const { user } = ctx.state;
    const { jobOffer, jobSalary, jobOfferQuestions, jobContracts, jobPositionTakings, skills } = ctx.request.body;

    console.log({ jobOffer });

    const company = await strapi.query('api::company.company')
      .findOne({
        select: ['id'],
        where: {
          user: user.id,
        },
      });

    console.log("JE SUIS LA 111111");

    const jobSalaryCreated = await strapi.query('api::jobs.salary')
      .create({
        data: {
          jobSalary,
        },
      });

    console.log("JE SUIS LA 222222");

    const jobOfferCreated = await strapi.query('api::job-offers.offer')
      .create({
        data: {
          ...jobOffer,
          company: company.id,
          jobSalary: jobSalaryCreated.id,
          jobContracts,
          jobPositionTakings,
          skills,
        },
      });

    console.log("JE SUIS LA 33333");

    await Promise.all(jobOfferQuestions.map(async jobOfferQuestion => {
      await strapi.query('api::job-offers.question')
        .create({
          data: {
            ...jobOfferQuestion,
            jobOffer: jobOfferCreated.id,
          },
        });
    }));

    ctx.body = await strapi.query('api::job-offers.offer')
      .findOne({
        where: {
          id: jobOfferCreated.id,
        },
        populate: {
          jobOfferQuestions: true,
          jobContracts: true,
          jobPositionTakings: true,
          jobSalary: true,
          skills: true,
          company: true,
        },
      });
  },
  recruiterUpdate: async ctx => {
    const { id } = ctx.params;

    ctx.body = await strapi.query('api::job-offers.offer')
      .update({
        where: {
          id,
        },
        data: ctx.request.body,
      });
  },
  recruiterDelete: async ctx => {
    const { id } = ctx.params;

    await strapi.query('api::job-offers.question')
      .delete({
        where: {
          jobOffer: id,
        },
      });

    await strapi.query('api::jobs.salary')
      .delete({
        where: {
          jobOffer: id,
        },
      });

    await strapi.query('api::job-offers.offer')
      .delete({
        where: {
          id,
        },
      });

    ctx.status = 200;
  },

  jobSeekerFind: async ctx => {
    const { limit } = ctx.query;
    const knex = strapi.db.connection;

    const jobOfferIds = await knex('job_offers')
      .whereNull('user_offer_statuses.id')
      .leftJoin('user_offer_statuses_job_offer_links', 'job_offers.id', 'user_offer_statuses_job_offer_links.offer_id')
      .leftJoin(
        'user_offer_statuses',
        'user_offer_statuses_job_offer_links.user_offer_status_id',
        'user_offer_statuses.id'
      )
      .select('job_offers.id')
      .limit(limit ?? 50);

    ctx.body = await strapi.query('api::job-offers.offer')
      .findMany({
        where: {
          id: jobOfferIds,
        },
        populate: {
          jobOfferQuestions: true,
          jobContracts: true,
          jobPositionTakings: true,
          jobSalary: true,
          skills: true,
          company: true,
        },
      });
  },

  findOne: async ctx => {
    const { id } = ctx.params;

    ctx.body = await strapi.query('api::job-offers.offer')
      .findOne({
        where: {
          id,
        },
        populate: {
          jobOfferQuestions: true,
          jobContracts: true,
          jobPositionTakings: true,
          jobSalary: true,
          skills: true,
          company: true,
        },
      });
  },
}));
