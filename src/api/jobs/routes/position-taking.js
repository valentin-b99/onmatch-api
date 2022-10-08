'use strict';

/**
 * jobs.position-taking router
 */

module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/jobs/position-takings',
      handler: 'position-taking.find',
    },
  ],
};
