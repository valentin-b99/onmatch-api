'use strict';

/**
 * users.user-information router
 */

module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/job-seekers/me',
      handler: 'user-information.jobSeekerFindOne',
    },
    {
      method: 'GET',
      path: '/recruiters/job-seekers',
      handler: 'user-information.recruiterFind',
    },
    //@todo POST addUserInfo 'userInformations/addUserInfo'
    //@todo PATCH user-informations
    //@todo POST recruiter-informations
    //@todo GET /recruiter/cvs
  ],
};
