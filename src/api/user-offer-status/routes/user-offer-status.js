'use strict';

/**
 * user-offer-status router
 */

module.exports = {
  routes: [
    {
      method: 'POST',
      path: '/job-seekers/job-offers/:id/status',
      handler: 'user-offer-status.create',
    },
  ],
};
