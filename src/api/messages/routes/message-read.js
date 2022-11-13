'use strict';

/**
 * messages.message-read router
 */

module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/messages/unread',
      handler: 'message-read.find',
    },
  ],
};
