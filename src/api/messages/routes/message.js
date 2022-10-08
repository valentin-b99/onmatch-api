'use strict';

/**
 * messages.message router
 */

module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/messages/rooms/:id/messages',
      handler: 'message.find',
    },
    {
      method: 'POST',
      path: '/messages/rooms/:id/messages',
      handler: 'message.create',
    },
  ],
};
