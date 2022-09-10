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
    //@todo POST user-has-job-work-hours
    //@todo GET /user-has-job-work-hours/me job work hours of the user
  ],
};
