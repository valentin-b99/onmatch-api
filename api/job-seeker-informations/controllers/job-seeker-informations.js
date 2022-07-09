'use strict';

/**
 * Read the documentation (https://strapi.io/documentation/developer-docs/latest/development/backend-customization.html#core-controllers)
 * to customize this controller
 */

module.exports = {
  deleteAll: async ctx => {
    const user_id = ctx.state.user.id;

    const res = await strapi.query('job-seeker-informations').delete({
      user: user_id,
    });
    ctx.send(res);
  },
  findMe: async ctx => {
    const user_id = ctx.state.user.id;
    const userInfo = await strapi.query('user-informations').findOne({ user: user_id });
    const skills = await strapi.query('user-has-skills').find({ user: user_id });
    const educations = await strapi.query('educations').find({ user: user_id });
    const experiences = await strapi.query('experiences').find({ user: user_id });
    let js_applications = await strapi.query('job-seeker-applications').find({ user: user_id });
    // console.log(js_applications)
    let lastOffer = null;
    let lastMessages = null;
    if (js_applications.length > 0) {
      js_applications.reverse((a, b) => new Date(a.updated_at) - new Date(b.updated_at));
      const company = await strapi.query('companies').findOne({ id: js_applications[0].job_offer.company }, ['logo']);
      // lastOffer = { ...js_applications[0], company: company };
      lastOffer = {
        id: js_applications[0].id,
        title: js_applications[0].job_offer.title,
        logo: company.logo.url,
        status: js_applications[0].status,
        created_at: js_applications[0].created_at,
        updated_at: js_applications[0].updated_at,
      };
      lastMessages = {};
    } else {
      lastOffer = {};
      lastMessages = {};
    }

    const result = {
      id: userInfo.user.id,
      avatar: userInfo?.avatar?.[0]?.url,
      firstName: userInfo.first_name,
      lastName: userInfo.last_name,
      age: userInfo.birth_date,
      city: userInfo.city,
      title: userInfo.title,
      description: userInfo.description,
      cv: {
        firstName: userInfo.first_name,
        lastName: userInfo.last_name,
        country: userInfo.country,
        city: userInfo.city,
        phone: userInfo.phone,
        educations: educations.map(education => {
          return {
            id: education.id,
            diploma: education.title,
            domain: education.domain,
            school: education.school,
            city: education.city,
            currentSchool: education.current_school,
            from: education.from_date,
            to: education.to_date,
          };
        }),
        skills: skills.map(skill => {
          return {
            id: skill.id,
            logo: skill.skill.icon.url,
            name: skill.skill.name,
            common: skill.common,
          };
        }),
        experiences: experiences.map(experience => {
          return {
            id: experience.id,
            title: experience.title,
            company: experience.company,
            city: experience.city,
            currentSociety: experience.current_company,
            from: experience.from_date,
            to: experience.to_date,
            description: experience.description,
          };
        }),
      },
      lastOffer: lastOffer,
      lastMessage: lastMessages,
    };

    ctx.send(result);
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
    const { search } = ctx.request.query;

    let js_applications = await strapi.query('job-seeker-applications').find({
      _where: [{
        user: user_id,
      }],
    });

    if (search !== '')
      js_applications
        = js_applications.filter(x => x.job_offer.title.toLowerCase().includes(search?.toLowerCase() ?? ''));

    const result = [];

    for (const value of js_applications) {
      const company = await strapi.query('companies').findOne({ id: value.job_offer.company }, ['logo']);
      const js_applications = await strapi.query('job-offer-status').findOne({ job_offer: value.job_offer.id });
      if (js_applications.status === 'unlike') {
        continue;
      }
      result.push({ ...value, company: company });
    }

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
    const { title, domain, city, school, from_date, to_date, currentSchool } = ctx.request.body;

    const default_date = new Date('2000-01-01').toISOString();

    const res = await strapi.query('educations').create({
      user: user_id,
      title: title,
      domain: domain,
      school: school,
      city: city,
      from_date: from_date === '' ? default_date : from_date,
      to_date: to_date === '' ? default_date : to_date,
      currentSchool: currentSchool,
    });
    res['user'] = user_id;

    ctx.send(res);
  },
  patchEducations: async ctx => {
    const user_id = ctx.state.user.id;
    const { id } = ctx.params;
    const body = ctx.request.body;

    const res = await strapi.query('educations').update(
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
    const { limit } = ctx.query;

    const company = await strapi.query('recruiter-informations').findOne({ user: ctx.state.user.id });
    const myJobOffers = await strapi.query('job-offers').find({ _limit: limit ?? 50, company: company.company.id });
    const jobSeekers = [];
    for (const joboffer of myJobOffers) {
      const res = await strapi.query('job-seeker-applications').find({ job_offer: joboffer.id, status: 'waiting' });
      jobSeekers.push(res);
    }

    const result = [];

    for (const jobSeeker of jobSeekers) {
      await Promise.all(jobSeeker.map(async value => {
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
          job_offer: value.job_offer,
          job_seeker_application_id: value.id,
        };
        result.push(user);
      }));
    }

    ctx.send(result);
  },
  recruiterFindOneJobSeeker: async ctx => {
    const { id } = ctx.params;

    const userInfo = await strapi.query('user-informations').findOne({ user: id });
    const skills = await strapi.query('user-has-skills').find({ user: id });
    const education = await strapi.query('educations').findOne({ user: id, current_school: 1 });
    const experience = await strapi.query('experiences').findOne({ user: id, current_company: 1 });

    return {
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
      job_offer: null,
    };
  },
};
