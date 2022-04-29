'use strict';

/**
 * Read the documentation (https://strapi.io/documentation/developer-docs/latest/development/backend-customization.html#core-controllers)
 * to customize this controller
 */

module.exports = {
  findMe: async ctx => {
    ctx.send(await strapi.query('job-seeker-informations').findOne({ user: ctx.state.user.id }));
  },
  getSkills: async ctx => {
    ctx.send(await strapi.query('user-has-skills').find({ user: ctx.state.user.id }, ['skill', 'id']));
  },
  deleteSkills: async ctx => {
    const user_id = ctx.state.user.id;
    const { id } = ctx.params;

    await strapi.query('user-has-skills').delete({ user: user_id, skill: id });

    ctx.send({ response: `User skill deleted with user_id: ${user_id} and skill_id: ${id}` });
  },
  putSkills: async ctx => {
    const user_id = ctx.state.user.id;
    const { skills } = ctx.request.body;

    await strapi.query('user-has-skills').delete({ user: user_id });

    for (const skill of skills) {
      await strapi.query('user-has-skills').create({
        common: skill.common,
        user: user_id,
        skill: skill.id,
      });
    }
    ctx.send({ response: `User skills replaced for user_id: ${user_id}` });
  },
  getApplication: async ctx => {
    const user_id = ctx.state.user.id;

    const js_applications = await strapi.query('job-seeker-applications').find({ user: user_id });


    const result = await Promise.all(js_applications.map(async value => {
      const company = await strapi.query('companies').findOne({ id: value.job_offer.company }, ['logo']);
      return { ...value, ...company };
    }));

    ctx.send(result);
  },
  getOneApplication: async ctx => {
    const user_id = ctx.state.user.id;
    const { id } = ctx.params;

    const js_applications
      = await strapi.query('job-seeker-applications').findOne({ user: user_id, job_offer: id }, ['job_offer', 'user']);

    const company = await strapi.query('companies').findOne({ id: js_applications.job_offer.company }, ['logo']);

    const result = { ...js_applications, ...company };

    ctx.send(result);
  },
  postApplication: async ctx => {
    const user_id = ctx.state.user.id;
    const { id } = ctx.params;

    await strapi.query('job-seeker-applications').create({ user: user_id, job_offer: id });

    ctx.send({ response: 'Job application created.' });
  },
  deleteApplication: async ctx => {
    const user_id = ctx.state.user.id;
    const { id } = ctx.params;

    await strapi.query('job-seeker-applications').delete({ user: user_id, job_offer: id });

    ctx.send({ response: 'Job application deleted.' });
  },
  postExperiences: async ctx => {
    const user_id = ctx.state.user.id;
    const { title, company, city, description, from_date, to_date, current } = ctx.request.body;

    const default_date = new Date('01-01-2000').toISOString();

    const res = await strapi.query('experiences').create({
      user: user_id,
      title: title,
      company: company,
      description: description,
      city: city,
      form_date: from_date === '' ? default_date : from_date,
      to_date: to_date === '' ? default_date : to_date,
      current: current,
    });
    res['user'] = user_id;

    ctx.send(res);
  },
  patchExperiences: async ctx => {
    const user_id = ctx.state.user.id;
    const { id } = ctx.params;
    const body = ctx.request.body;

    const res = await strapi.query('experiences').update(
      { id: id, user: user_id },
      {
        ...body,
        user: user_id,
      });
    res['user'] = user_id;

    ctx.send(res);
  },
  deleteExperiences: async ctx => {
    const user_id = ctx.state.user.id;
    const { id } = ctx.params;

    const res
      = await strapi.query('experiences').delete({ user: user_id, id: id });

    ctx.send(res);
  },
  postEducations: async ctx => {
    const user_id = ctx.state.user.id;
    const { title, company, city, description, from_date, to_date, current } = ctx.request.body;

    const default_date = new Date('01-01-2000').toISOString();

    const res = await strapi.query('experiences').create({
      user: user_id,
      title: title,
      company: company,
      description: description,
      city: city,
      form_date: from_date === '' ? default_date : from_date,
      to_date: to_date === '' ? default_date : to_date,
      current: current,
    });
    res['user'] = user_id;

    ctx.send(res);
  },
  patchEducations: async ctx => {
    const user_id = ctx.state.user.id;
    const { id } = ctx.params;
    const body = ctx.request.body;

    const res = await strapi.query('experiences').update(
      { id: id, user: user_id },
      {
        ...body,
        user: user_id,
      });
    res['user'] = user_id;

    ctx.send(res);
  },
  deleteEducations: async ctx => {
    const user_id = ctx.state.user.id;
    const { id } = ctx.params;

    const res
      = await strapi.query('educations').delete({ user: user_id, id: id });

    ctx.send(res);
  },
  recruiterFindJobSeeker: async ctx => {
    ctx.send(await strapi.query('job-seeker-informations').find({ _limit: -1 }));
  },
  recruiterFindOneJobSeeker: async ctx => {
    const { id } = ctx.params;
    ctx.send(await strapi.query('job-seeker-informations').findOne({ user: id }));
  },
};
