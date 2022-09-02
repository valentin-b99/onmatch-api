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
      method: 'PATCH',
      path: '/job-seekers/educations',
      handler: 'education.jobSeekerUpdate',
    },
  ],
};
