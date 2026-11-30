
const amqp = require("amqplib");

let channel;

const connectRabbitMQ = async () => {
    try {
        const connection = await amqp.connect(
            process.env.RABBITMQ_URL
        );

        channel = await connection.createChannel();

        await channel.assertExchange(
            "zomato_events",
            "topic",
            { durable: true }
        );

        console.log("Rider RabbitMQ Connected");

    } catch (error) {
        console.log("RabbitMQ Error:", error.message);
        throw error;
    }
};

const getChannel = () => channel;

module.exports = {
    connectRabbitMQ,
    getChannel
};
