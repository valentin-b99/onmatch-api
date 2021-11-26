module.exports = ({ env }) => ({
  host: env('HOST', '0.0.0.0'),
  port: env.int('PORT', 1337),
  //url: env('PUBLIC_URL', ''),
  admin: {
    auth: {
      secret: env('ADMIN_JWT_SECRET', '01d6ec68e5bcfcd5c181f8e6f8789d15'),
    },
    //url: env('ADMIN_URL', '/admin'),
  },
});
