'use strict';

/**
 * job-seeker-application service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::job-seeker-application.job-seeker-application');
