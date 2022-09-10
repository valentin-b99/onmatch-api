'use strict';

/**
 * jobs.contract router
 */

module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/jobs/contracts',
      handler: 'contract.find',
    },
    //@todo POST user-has-job-contracts
    //@todo GET /user-has-job-contracts/me job contract of the user
  ],
};

