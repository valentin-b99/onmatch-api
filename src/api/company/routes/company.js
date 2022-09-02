'use strict';

/**
 * company router
 */

module.exports = {
  routes: [
    {
      method: 'POST',
      path: '/recruiter/companies',
      handler: 'company.recruiterCreate',
      config: {
        policies: ['plugins::users-permissions.isAuthenticated'],
      },
    },
  ],
};
