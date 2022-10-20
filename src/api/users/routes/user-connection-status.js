'use strict';

/**
 * users.user-connection-status router
 */

module.exports = {
  routes: [
    {
      method: 'PATCH',
      path: '/users/connection-status',
      handler: 'user-connection-status.update',
    },
  ],
};
