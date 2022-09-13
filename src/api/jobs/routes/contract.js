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
  ],
};

