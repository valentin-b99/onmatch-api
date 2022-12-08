'use strict';

/**
 * messages.room service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::messages.room');
