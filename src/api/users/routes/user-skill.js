'use strict';

/**
 * users.user-skill router
 */

module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/job-seekers/skills',
      handler: 'user-skill.jobSeekerFindSkills',
    },
    {
      method: 'PATCH',
      path: '/job-seekers/skills',
      handler: 'user-skill.jobSeekerUpdateSkills',
    },
  ],
};
