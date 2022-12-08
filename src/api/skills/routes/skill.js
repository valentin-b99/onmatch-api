'use strict';

/**
 * skills.skill router
 */

module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/skills',
      handler: 'skill.find',
    },
  ],
};
