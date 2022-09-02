'use strict';

/**
 * job-offers.answer router
 */

module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/recruiter/job-offers/questions/:id/answers',
      handler: 'answer.recruiterFind',
    },
    {
      method: 'POST',
      path: '/job-seekers/job-offers/questions/:id/answers',
      handler: 'answer.jobSeekerCreate',
    },
  ],
};
