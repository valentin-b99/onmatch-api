'use strict';

/**
 * job-contract service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::job-contract.job-contract');
