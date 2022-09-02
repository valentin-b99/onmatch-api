'use strict';

/**
 * messages.room router
 */

module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/messages/rooms',
      handler: 'room.find',
    },
    {
      method: 'GET',
      path: '/messages/rooms/:id',
      handler: 'room.findOne',
    },
    {
      method: 'POST',
      path: '/messages/rooms',
      handler: 'room.create',
    },
  ],
};
