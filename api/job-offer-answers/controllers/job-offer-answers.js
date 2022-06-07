'use strict';

/**
 * Read the documentation (https://strapi.io/documentation/developer-docs/latest/development/backend-customization.html#core-controllers)
 * to customize this controller
 */

module.exports = {
  jobSeekerFind: async ctx => {
    const { id } = ctx.params;

    const jobAnswers = await strapi.query('job-offer-answers').find({ job_offer_question: id });

    const result = [];
    for (const jobAnswer of jobAnswers) {
      const question = jobAnswer.job_offer_question;
      const video = jobAnswer.video;
      result.push({ ...{ id: jobAnswer.id }, question, video });
    }

    ctx.send(result);
  },
  recruiterFind: async ctx => {
    const { id } = ctx.params;
    const jobAnswers = await strapi.query('job-offer-answers').find({ job_offer_question: id });

    console.log(jobAnswers)

    const result = [];
    for (const jobAnswer of jobAnswers) {
      const question = jobAnswer.job_offer_question;
      const video = jobAnswer.video;
      result.push({ ...{ id: jobAnswer.id }, question, video });
    }

    ctx.send(result);
  },
  create: async ctx => {
    const { job_offer_question, job_seeker_application, video } = ctx.request.body;

    await strapi.query('job-offer-answers').create({
      job_offer_question: job_offer_question,
      job_seeker_application: job_seeker_application,
      video: video,
    });

    ctx.send('Success');
  },
};
