'use strict';

/**
 * experience router
 */

module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/job-seekers/experiences',
      handler: 'experience.jobSeekerFind',
    },
    {
      method: 'PATCH',
      path: '/job-seekers/experiences',
      handler: 'experience.jobSeekerUpdate',
    },
  ],
};
