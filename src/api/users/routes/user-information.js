'use strict';

/**
 * users.user-information router
 */

module.exports = {
  routes: [
    {
      method: 'PATCH',
      path: '/users/informations/me',
      handler: 'user-information.userInformationUpdate',
    },
    {
      method: 'GET',
      path: '/job-seekers/me',
      handler: 'user-information.jobSeekerFindOne',
    },
    {
      method: 'PATCH',
      path: '/job-seekers/me',
      handler: 'user-information.jobSeekerUpdate',
    },
    {
      method: 'GET',
      path: '/recruiters/me',
      handler: 'user-information.recruiterFindOne',
    },
    {
      method: 'GET',
      path: '/recruiters/job-seekers',
      handler: 'user-information.recruiterFind',
    },
    {
      method: 'GET',
      path: '/recruiters/cvs',
      handler: 'user-information.recruiterCvTheque',
    },
    {
      method: 'GET',
      path: '/recruiters/cvs/:id',
      handler: 'user-information.recruiterFindCv',
    },
  ],
};
