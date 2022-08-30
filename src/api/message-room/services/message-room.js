'use strict';

/**
 * message-room service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::message-room.message-room');
