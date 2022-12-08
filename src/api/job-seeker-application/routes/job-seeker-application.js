'use strict';

/**
 * job-seeker-application router
 */

module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/recruiters/job-offers/:id(\\d|all)/applications',
      handler: 'job-seeker-application.recruiterFind',
    },
    {
      method: 'PATCH',
      path: '/recruiters/job-offers/applications/:id',
      handler: 'job-seeker-application.recruiterUpdate',
    },
    {
      method: 'GET',
      path: '/job-seekers/job-offers/applications',
      handler: 'job-seeker-application.jobSeekerFind',
    },
    {
      method: 'GET',
      path: '/job-seekers/job-offers/:id/applications',
      handler: 'job-seeker-application.jobSeekerFindOne',
    },
    {
      method: 'DELETE',
      path: '/job-seekers/job-offers/applications/:id',
      handler: 'job-seeker-application.jobSeekerDelete',
    },
  ],
};
