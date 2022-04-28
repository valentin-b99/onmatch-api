'use strict';

/**
 * Read the documentation (https://strapi.io/documentation/developer-docs/latest/development/backend-customization.html#core-controllers)
 * to customize this controller
 */

async function createMultipleJobOffersResponse(init) {
  const result = [];

  for (const elem of init) {
    const questionsQuery = await strapi.query('job-offer-questions').find({ job_offer: elem.id });


    const questions = questionsQuery.map(question => {
      return question.text;
    });

    result.push({ ...questionsQuery[0].job_offer, questions });
  }

  return result;
}

async function createOneJobOfferResponse(job_offer_id) {
  const questionsQuery = await strapi.query('job-offer-questions').find({ job_offer: job_offer_id });

  const questions = questionsQuery.map(question => {
    return question.text;
  });

  return { ...questionsQuery[0].job_offer, questions };
}

module.exports = {
  find: async ctx => {
    let init = await strapi.query('job-offers').find({ company: ctx.state.user.id });

    const result = await createMultipleJobOffersResponse(init);

    ctx.send(result);
  },
  findOne: async ctx => {
    const { id } = ctx.params;

    const result = await createOneJobOfferResponse(id);

    ctx.send(result);
  },
  jobSeekerFind: async ctx => {
    let init = await strapi.query('job-offers');

    const result = await createMultipleJobOffersResponse(init);

    ctx.send(result);
  },
  jobSeekerFindOne: async ctx => {
    const { id } = ctx.params;

    const result = await createOneJobOfferResponse(id);

    ctx.send(result);
  },
};
