'use strict';

/**
 * users.user-information router
 */

module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/job-seekers/me',
      handler: 'user-information.jobSeekerFindOne',
    },
    {
      method: 'GET',
      path: '/recruiters/job-seekers',
      handler: 'user-information.recruiterFind',
    },
  ],
};
