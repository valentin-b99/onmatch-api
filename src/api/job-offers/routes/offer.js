'use strict';

/**
 * job-offers.offer router
 */

module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/recruiters/job-offers',
      handler: 'offer.recruiterFind',
    },
    {
      method: 'GET',
      path: '/recruiters/job-offers/:id',
      handler: 'offer.findOne',
    },
    {
      method: 'POST',
      path: '/recruiters/job-offers',
      handler: 'offer.recruiterCreate',
    },
    {
      method: 'PATCH',
      path: '/recruiters/job-offers/:id',
      handler: 'offer.recruiterUpdate',
    },
    {
      method: 'DELETE',
      path: '/recruiters/job-offers/:id',
      handler: 'offer.recruiterDelete',
    },
    {
      method: 'GET',
      path: '/job-seekers/job-offers',
      handler: 'offer.jobSeekerFind',
    },
    {
      method: 'GET',
      path: '/job-seekers/job-offers/:id(\\d+)',
      handler: 'offer.findOne',
    },
  ],
};
