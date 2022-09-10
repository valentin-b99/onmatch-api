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
    //@todo add POST user-has-skills
  ],
};
