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
      method: 'POST',
      path: '/job-seekers/experiences',
      handler: 'experience.jobSeekerCreate',
    },
    {
      method: 'DELETE',
      path: '/job-seekers/experiences/:id',
      handler: 'experience.jobSeekerDelete',
    },
  ],
};
