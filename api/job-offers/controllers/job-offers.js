'use strict';

/**
 * Read the documentation (https://strapi.io/documentation/developer-docs/latest/development/backend-customization.html#core-controllers)
 * to customize this controller
 */

async function createMultipleJobOffersResponse(init) {
  const result = [];

  for (const elem of init) {
    const questionsQuery = await strapi.query('job-offer-questions').find({ job_offer: elem.id });
    const jobContracts = await strapi.query('job-offer-has-job-contracts').find({ job_offer: elem.id });
    const jobPositionTakings = await strapi.query('job-offer-has-job-position-takings').find({ job_offer: elem.id });
    const jobSalaries = await strapi.query('job-offer-has-job-salaries').find({ job_offer: elem.id });
    const jobSkills = await strapi.query('job-offer-has-skills').find({ job_offer: elem.id });
    const company = await strapi.query('companies').findOne({ id: elem.company.id });


    const questions = [];

    questionsQuery.map(question => {
      questions.push(
        { id: question.id, text: question.text }
      );
    });

    const job_contracts = jobContracts.map(jobContract => jobContract.job_contract);

    const job_position_takings = jobPositionTakings.map(jobPositionTaking => jobPositionTaking.job_position_taking);

    const job_salaries = jobSalaries.map(jobSalary => jobSalary.job_salary);

    const job_skills = jobSkills.map(jobSkill => jobSkill.skill);

    const details = { job_contracts, job_position_takings, job_salaries };

    result.push({ ...elem, details, job_skills, questions, company });
  }

  return result;
}

async function createOneJobOfferResponse(job_offer, company) {
  const questionsQuery = await strapi.query('job-offer-questions').find({ job_offer: job_offer.id });
  const jobContracts = await strapi.query('job-offer-has-job-contracts').find({ job_offer: job_offer.id });
  const jobPositionTakings = await strapi.query('job-offer-has-job-position-takings').find({ job_offer: job_offer.id });
  const jobSalaries = await strapi.query('job-offer-has-job-salaries').find({ job_offer: job_offer.id });
  const jobSkills = await strapi.query('job-offer-has-skills').find({ job_offer: job_offer.id });

  const questions = [];

  questionsQuery.map(question => {
    questions.push(
      { id: question.id, text: question.text }
    );
  });

  const job_contracts = jobContracts.map(jobContract => jobContract.job_contract);

  const job_position_takings = jobPositionTakings.map(jobPositionTaking => jobPositionTaking.job_position_taking);

  const job_salaries = jobSalaries.map(jobSalary => jobSalary.job_salary);

  const job_skills = jobSkills.map(jobSkill => jobSkill.skill);

  const details = { job_contracts, job_position_takings, job_salaries };

  return { ...job_offer, company, details, job_skills, questions };
}

module.exports = {
  find: async ctx => {
    const user_id = ctx.state.user.id;
    const { search } = ctx.request.query;

    const company = await strapi.query('companies').findOne({ user: user_id });

    let init = await strapi.query('job-offers').find({
      _where: [{
        title_contains: search,
      },{
        company: company.id,
      }],
    });

    const result = await createMultipleJobOffersResponse(init);

    ctx.send(result);
  },
  findOne: async ctx => {
    const { id } = ctx.params;

    let init = await strapi.query('job-offers').findOne({ id: id });

    if (init === null) ctx.send({});
    else {
      const result = await createOneJobOfferResponse(init, init?.company);

      ctx.send(result);
    }
  },
  jobSeekerFind: async ctx => {
    const { limit } = ctx.query;
    const knex = strapi.connections.default;

    let init = await knex('job_offer')
      .whereNull('job_seeker_job_offer_status.id')
      .leftJoin('job_seeker_job_offer_status', 'job_offer.id', 'job_seeker_job_offer_status.job_offer')
      .select('job_offer.*').limit(limit ?? 50);

    init = Object.values(JSON.parse(JSON.stringify(init)));

    const result = await createMultipleJobOffersResponse(init);

    ctx.send(result);
  },
  jobSeekerFindOne: async ctx => {
    const { id } = ctx.params;

    let init = await strapi.query('job-offers').findOne({ id: id });

    if (init === null) ctx.send({});
    else {
      const result = await createOneJobOfferResponse(init, init?.company);

      ctx.send(result);
    }
  },
  createJobOffer: async ctx => {
    const body = ctx.request.body;
    const user_id = ctx.state.user.id;
    const { id } = await strapi.query('companies').findOne({ user: user_id });

    const res = await strapi.query('job-offers').create({ ...body.job_offer, company: id });

    for (const jobContract of body.job_contracts) {
      await strapi.query('job-offer-has-job-contracts').create(jobContract);
    }

    for (const positionTaking of body.position_takings) {
      await strapi.query('job-offer-has-position-takings').create(positionTaking);
    }

    for (const jobSalary of body.job_salaries) {
      await strapi.query('job-offer-has-job-salaries').create(jobSalary);
    }

    for (const skill of body.skills) {
      await strapi.query('job-offer-has-skills').create({
        skill: skill.id,
        job_offer: res?.id,
      });
    }


    for (const question of body.questions) {
      console.log({
        ...question,
        job_offer: res?.id,
      })
      await strapi.query('job-offer-questions').create({
        ...question,
        job_offer: res?.id,
      });
    }

    ctx.send('Success');
  },
  patchJobOffer: async ctx => {
    const { id } = ctx.params;
    const body = ctx.request.body;

    await strapi.query('job-offers').update({ id: id }, body);

    ctx.send('Success');
  },
  deleteJobOffer: async ctx => {
    const { id } = ctx.params;

    await strapi.query('job-offers').delete({ id: id });
    await strapi.query('job-offer-has-job-contracts').delete({ job_offer: id });
    await strapi.query('job-offer-has-job-position-takings').delete({ job_offer: id });
    await strapi.query('job-offer-has-job-salaries').delete({ job_offer: id });
    await strapi.query('job-offer-has-skills').delete({ job_offer: id });

    ctx.send('Success');
  },
  getApplications: async ctx => {
    const { id } = ctx.params;
    const { search } = ctx.request.query;

    let js_applications = await strapi.query('job-seeker-applications').find({
      _where: [{
        job_offer: id,
      }],
    });

    if (search !== '') {
      js_applications = js_applications
        .filter(x => x.job_offer.title.toLowerCase().includes(search?.toLowerCase() ?? ''));
    }

    const result = [];

    for (const value of js_applications) {
      const userInfo = await strapi.query('user-informations').findOne({ user: value.user.id });
      const skills = await strapi.query('user-has-skills').find({ user: value.user.id });
      const education = await strapi.query('educations').findOne({ user: value.user.id, current_school: 1 });
      const experience = await strapi.query('experiences').findOne({ user: value.user.id, current_company: 1 });

      const user = {
        id: userInfo.user.id,
        avatar: userInfo.avatar?.[0]?.url,
        firstName: userInfo.first_name,
        lastName: userInfo.last_name,
        city: userInfo.city,
        title: userInfo.title,
        description: userInfo.description,
        education,
        skills: skills.map(skill => {
          return {
            id: skill.id,
            logo: skill.skill.icon.url,
            name: skill.skill.name,
            common: skill.common,
          };
        }),
        experience,
      };
      result.push({ status: value.status , user: user });
    }

    ctx.send(result);
  },
};
