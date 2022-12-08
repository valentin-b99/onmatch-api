'use strict';

/**
 * education router
 */

module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/job-seekers/educations',
      handler: 'education.jobSeekerFind',
    },
    {
      method: 'POST',
      path: '/job-seekers/educations',
      handler: 'education.jobSeekerCreate',
    },
    {
      method: 'DELETE',
      path: '/job-seekers/educations/:id',
      handler: 'education.jobSeekerDelete',
    },
  ],
};
