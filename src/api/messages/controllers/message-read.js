'use strict';

/**
 * messages.message-read controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::messages.message-read', ({ strapi }) => ({
  find: async ctx => {
    const { user } = ctx.state;
    const knex = strapi.db.connection;

    const count = await knex('messages')
      .leftJoin('messages_user_links', 'messages.id', 'messages_user_links.message_id')
      .leftJoin('messages_message_room_links', 'messages.id', 'messages_message_room_links.message_id')
      .leftJoin(
        'up_users_message_rooms_links',
        'messages_message_room_links.room_id',
        'up_users_message_rooms_links.room_id'
      )
      .leftJoin('message_reads_message_links', 'messages.id', 'message_reads_message_links.message_id')
      .where('up_users_message_rooms_links.user_id', user.id)
      .andWhereNot('messages_user_links.user_id', user.id)
      .andWhere(function() {
        this.whereNotIn('message_reads_message_links.message_read_id',
          knex('message_reads')
            .select('message_reads.id')
            .leftJoin('message_reads_user_links', 'message_reads.id', 'message_reads_user_links.message_read_id')
            .where('message_reads_user_links.user_id', user.id)
        )
          .orWhereNull('message_reads_message_links.message_read_id');
      })
      .count('id', { as: 'count' })
      .then(res => parseInt(res[0]?.count ?? 0, 10));

    ctx.body = {
      count,
    };
  },
}));
