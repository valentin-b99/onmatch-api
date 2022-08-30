module.exports = ({ env }) => ({
  connection: {
    client: 'mysql',
    connection: {
      host: env('DATABASE_HOST', '127.0.0.1'),
      port: env.int('DATABASE_PORT', 3306),
      database: env('DATABASE_NAME', 'onmatch'),
      user: env('DATABASE_USERNAME', 'onmatch'),
      password: env('DATABASE_PASSWORD', 'onmatch'),
      ssl: env.bool('DATABASE_SSL', false),
      charset: 'utf8mb4',
    },
  },
});
