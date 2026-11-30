
const { getChannel } = require("./connection");

const publishEvent = (event, data) => {
    const channel = getChannel();

    if (!channel) {
        console.log("RabbitMQ channel not available");
        return false;
    }

    channel.publish(
        "zomato_events",
        event,
        Buffer.from(JSON.stringify(data)),
        { persistent: true }
    );

    console.log("Event Published:", event);

    return true;
};

module.exports = publishEvent;
