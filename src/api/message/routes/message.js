'use strict';

/**
 * messages.room router
 */

module.exports = {
    routes: [
        {
            method: 'GET',
            path: '/messages/rooms/:id',
            handler: 'message.find',
        },
        {
            method: 'POST',
            path: '/messages/rooms/:id',
            handler: 'message.create',
        },
    ],
};
