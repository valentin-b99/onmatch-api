const request = require('supertest');
const {
  updatePluginStore,
  responseHasError,
  setupStrapi,
  stopStrapi,
} = require('./../helpers/strapi');
const { createUser, defaultData, mockUserData } = require('./factory');

jest.setTimeout(30000);

/** this code is called once before any test is called */
beforeAll(async () => {
  await setupStrapi(); // singleton so it can be called many times
});

/** this code is called once before all the tested are finished */
afterAll(async () => {
  await stopStrapi();
});

describe('Default User methods', () => {
  let user;

  beforeAll(async () => {
    user = await createUser(strapi);
  });

  it('should login user and return jwt token', async () => {
    const jwt = strapi.plugins['users-permissions'].services.jwt.issue({
      id: user.id,
    });

    await request(strapi.server) // app server is and instance of Class: http.Server
      .post('/auth/local')
      .set('accept', 'application/json')
      .set('Content-Type', 'application/json')
      .send({
        identifier: user.email,
        password: defaultData.password,
      })
      .expect('Content-Type', /json/)
      .expect(200)
      .then(async data => {
        expect(data.body.jwt).toBeDefined();
        const verified = await strapi.plugins[
          'users-permissions'
        ].services.jwt.verify(data.body.jwt);
        // jwt does have a random seed, each issue can be different
        expect(data.body.jwt === jwt || !!verified).toBe(true);
      });
  });

  it('should return users data for authenticated user', async () => {
    const jwt = strapi.plugins['users-permissions'].services.jwt.issue({
      id: user.id,
    });

    await request(strapi.server) // app server is and instance of Class: http.Server
      .get('/users/me')
      .set('accept', 'application/json')
      .set('Content-Type', 'application/json')
      .set('Authorization', 'Bearer ' + jwt)
      .expect('Content-Type', /json/)
      .expect(200)
      .then(data => {
        expect(data.body).toBeDefined();
        expect(data.body.id).toBe(user.id);
        expect(data.body.username).toBe(user.username);
        expect(data.body.email).toBe(user.email);
      });
  });

  it('should allow register users ', async () => {
    await request(strapi.server) // app server is and instance of Class: http.Server
      .post('/auth/local/register')
      .set('accept', 'application/json')
      .set('Content-Type', 'application/json')
      .send({
        ...mockUserData(),
      })
      .expect('Content-Type', /json/)
      .expect(200)
      .then(data => {
        expect(data.body).toBeDefined();
        expect(data.body.jwt).toBeDefined();
        expect(data.body.user).toBeDefined();
      });
  });
});

describe('Confirmation User methods', () => {
  let user;

  beforeAll(async () => {
    await updatePluginStore('users-permissions', 'advanced', {
      email_confirmation: true,
    });

    user = await createUser(strapi, {
      ...mockUserData(),
      confirmed: false,
    });
  });

  afterAll(async () => {
    await updatePluginStore('users-permissions', 'advanced', {
      email_confirmation: false,
    });
  });

  it('unconfirmed user should not login', async () => {
    await request(strapi.server) // app server is and instance of Class: http.Server
      .post('/auth/local')
      .set('accept', 'application/json')
      .set('Content-Type', 'application/json')
      .send({
        identifier: user.email,
        password: defaultData.password,
      })
      .expect('Content-Type', /json/)
      .expect(400)
      .then(data => {
        expect(responseHasError('Auth.form.error.confirmed', data.body)).toBe(
          true
        );
      });
  });
});
