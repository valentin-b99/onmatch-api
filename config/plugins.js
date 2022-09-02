module.exports = ({ env }) => ({

  upload: {
    config: {
      provider: env('AWS_ACCESS_KEY_ID') && env('AWS_ACCESS_SECRET') && env('AWS_REGION') && env('AWS_BUCKET_NAME')
        ? 'aws-s3'
        : 'local',
      providerOptions: {
        accessKeyId: env('AWS_ACCESS_KEY_ID'),
        secretAccessKey: env('AWS_ACCESS_SECRET'),
        region: env('AWS_REGION'),
        params: {
          Bucket: env('AWS_BUCKET_NAME'),
        },
      },
      // These parameters could solve issues with ACL public-read access
      // see [this issue](https://github.com/strapi/strapi/issues/5868) for details
      actionOptions: {
        upload: {
          ACL: null,
        },
        uploadStream: {
          ACL: null,
        },
      },
    },
  },

  email: {
    config: {
      provider: 'sendgrid',
      providerOptions: {
        apiKey: env('SENDGRID_API_KEY'),
      },
      settings: {
        defaultFrom: env('SENDGRID_EMAIL'),
        defaultReplyTo: env('SENDGRID_EMAIL'),
      },
    },
  },

  sentry: {
    enabled: !!env('SENTRY_DSN'),
    config: {
      dsn: env('SENTRY_DSN'),
    },
  },

  'entity-relationship-chart': {
    enabled: true,
  },

});
