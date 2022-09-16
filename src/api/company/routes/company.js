'use strict';

/**
 * company router
 */

module.exports = {
  routes: [
    {
      method: 'PATCH',
      path: '/recruiters/companies',
      handler: 'company.recruiterUpdate',
    },
  ],
};
