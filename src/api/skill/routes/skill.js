'use strict';

/**
 * skill router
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
