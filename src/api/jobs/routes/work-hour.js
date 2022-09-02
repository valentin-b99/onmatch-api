'use strict';

/**
 * jobs.work-hour router
 */

module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/jobs/work-hours',
      handler: 'work-hour.find',
    },
  ],
};
