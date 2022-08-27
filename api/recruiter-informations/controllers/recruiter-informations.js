'use strict';

/**
 * Read the documentation
 * (https://strapi.io/documentation/developer-docs/latest/development/backend-customization.html#core-controllers)
 * to customize this controller
 */

module.exports = {
  findCvs: async ctx => {
    const { search } = ctx.request.query;

    const jsa = await strapi.query('job-seeker-informations').find();

    let result = await Promise.all(jsa?.map(async cv => {
      const userInfo = await strapi.query('user-informations').findOne({ user: cv.user.id });
      const userSkills = await strapi.query('user-has-skills').find({ user: cv.user.id });
      return {
        id: userInfo.user.id,
        avatar: userInfo?.avatar[0].url,
        firstName: userInfo.first_name,
        lastName: userInfo.last_name,
        title: userInfo.title,
        skills: userSkills.map(skill => {
          return {
            id: skill.id,
            logo: skill.skill.icon.url,
            name: skill.skill.name,
            common: skill.common,
          };
        }),
      };
    }));
    if (search !== '')
      result = result.filter(x => {
        return x?.firstName?.toLowerCase().includes(search?.toLowerCase() ?? '')
          || x?.lastMessage?.toLowerCase().includes(search?.toLowerCase() ?? '')
          || x?.title?.toLowerCase().includes(search?.toLowerCase() ?? '');
      });

    ctx.send(result);
  },
  findOneCvs: async ctx => {
    const { id } = ctx.params;
    const userInfo = await strapi.query('user-informations').findOne({ user: id });
    const skills = await strapi.query('user-has-skills').find({ user: id });
    const educations = await strapi.query('educations').find({ user: id });
    const experiences = await strapi.query('experiences').find({ user: id });
    let js_applications = await strapi.query('job-seeker-applications').find({ user: id });

    let lastOffer = null;
    if (js_applications.length > 0) {
      js_applications.reverse((a, b) => new Date(a.updated_at) - new Date(b.updated_at));
      const company = await strapi.query('companies').findOne({ id: js_applications[0].job_offer.company }, ['logo']);
      lastOffer = {
        id: js_applications[0].id,
        title: js_applications[0].job_offer.title,
        logo: company.logo.url,
        status: js_applications[0].status,
        created_at: js_applications[0].created_at,
        updated_at: js_applications[0].updated_at,
      };
    } else {
      lastOffer = {};
    }

    const result = {
      id: userInfo.id,
      avatar: userInfo.avatar[0].url,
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
      lastMessage: {},
    };

    ctx.send(result);
  },
};
