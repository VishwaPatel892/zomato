
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const {
    connectRabbitMQ
} = require("./rabbitmq/connection");

const startConsumer = require("./rabbitmq/consumer");

const riderRoutes = require("./routes/riderRoutes");
const deliveryRoutes = require("./routes/deliveryRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/riders", riderRoutes);
app.use("/api/riders/deliveries", deliveryRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("Zomato Rider Service Running");
});

// Start server
const startServer = async () => {
    try {
        await connectDB();

        await connectRabbitMQ();

        await startConsumer();

        const PORT = process.env.PORT || 5003;

        app.listen(PORT, () => {
            console.log(`Rider Service running on port ${PORT}`);
        });

    } catch (error) {
        console.log("Server Error:", error.message);
        process.exit(1);
    }
};

startServer();
