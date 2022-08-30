'use strict';

/**
 * job-salary service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::job-salary.job-salary');
