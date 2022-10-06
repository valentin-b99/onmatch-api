'use strict';

/**
 * message controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::message.message', ({ strapi }) => ({
    find: async ctx => {
        const { user } = ctx.state;
        const { id } = ctx.params;

        strapi.log.warn(id)
        ctx.body = await strapi.query('api::messages.room')
            .findOne({
                where: {
                    id,
                    users: user.id,
                },
                populate: {
                    messages: {
                        populate: {
                            user: true
                        },
                        orderBy: {
                            createdAt: 'ASC',
                        },
                    },
                },
                orderBy: {
                    updatedAt: 'DESC',
                },
            });
        // const room = await strapi.query('api::messages.room')
        //   .findOne({
        //     where: {
        //       id,
        //       users: user.id,
        //     },
        //   });

        // if (!room) {
        //   ctx.status = 401;
        // } else {
        //   ctx.body = await strapi.query('api::messages.message')
        //     .findMany({
        //       where: {
        //         messageRoom: id,
        //       },
        //     });
        // }
    },
    create: async ctx => {
        const { id } = ctx.params;
        const { userId, content } = ctx.request.body;

        console.error({
            user: userId.toString(),
            messageRoom: id,
            content,
        })
        ctx.body = await strapi.query('api::message.message')
            .create({
                data: {
                    user: userId.toString(),
                    messageRoom: id,
                    content,
                },
                populate: {
                    user: true,
                }
            });
    },
}));