'use strict';

const jwt = require('@strapi/plugin-users-permissions/server/services/jwt');
const providers = require('@strapi/plugin-users-permissions/server/services/providers');
const user = require('./user');
const role = require('@strapi/plugin-users-permissions/server/services/role');
const usersPermissions = require('@strapi/plugin-users-permissions/server/services/users-permissions');
const providersRegistry = require('@strapi/plugin-users-permissions/server/services/providers-registry');

module.exports = {
  jwt,
  providers,
  'providers-registry': providersRegistry,
  role,
  user,
  'users-permissions': usersPermissions,
};
