'use strict';

/**
 * message-room router
 */

const { createCoreRouter } = require('@strapi/strapi').factories;

module.exports = createCoreRouter('api::message-room.message-room');
