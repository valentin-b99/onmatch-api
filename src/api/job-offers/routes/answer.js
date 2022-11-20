'use strict';

/**
 * job-offers.answer router
 */

module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/job-seekers/applications/:applicationId/questions/:questionId/answers',
      handler: 'answer.answerFind',
    },
    {
      method: 'POST',
      path: '/job-seekers/job-offers/questions/:id/answers',
      handler: 'answer.jobSeekerCreate',
    },
  ],
};
