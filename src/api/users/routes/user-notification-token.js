'use strict';

/**
 * users.user-notification-token router
 */

module.exports = {
  routes: [
    {
      method: 'POST',
      path: '/users/notification-tokens',
      handler: 'user-notification-token.create',
    },
  ],
};
