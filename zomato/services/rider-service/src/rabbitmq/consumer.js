
const { getChannel } = require("./connection");
const Delivery = require("../models/Delivery");

const startConsumer = async () => {
    const channel = getChannel();

    await channel.assertQueue("rider_order_queue", {
        durable: true
    });

    await channel.bindQueue(
        "rider_order_queue",
        "zomato_events",
        "order.created"
    );

    channel.consume("rider_order_queue", async (msg) => {
        if (!msg) return;

        try {
            const order = JSON.parse(msg.content.toString());

            await Delivery.create({
                orderId: String(order.orderId || order._id),
                restaurantId: order.restaurantId,
                customerId: order.customerId,
                deliveryAddress: order.deliveryAddress
            });

            console.log("New delivery received");

            channel.ack(msg);

        } catch (error) {
            console.log("Consumer Error:", error.message);

            channel.nack(msg, false, false);
        }
    });

    console.log("Rider Consumer Started");
};

module.exports = startConsumer;
