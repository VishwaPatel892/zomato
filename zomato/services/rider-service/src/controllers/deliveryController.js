
const Delivery = require("../models/Delivery");
const Rider = require("../models/Rider");
const publishEvent = require("../rabbitmq/publisher");

// GET AVAILABLE DELIVERIES
exports.getDeliveries = async (req, res) => {
    try {
        const deliveries = await Delivery.find({
            status: "pending"
        });

        res.json(deliveries);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// ACCEPT DELIVERY
exports.acceptDelivery = async (req, res) => {
    try {
        const rider = await Rider.findById(req.riderId);

        if (!rider || !rider.isAvailable) {
            return res.status(400).json({
                message: "Rider is not available"
            });
        }

        const delivery = await Delivery.findOneAndUpdate(
            {
                _id: req.params.id,
                status: "pending",
                riderId: null
            },
            {
                riderId: req.riderId,
                status: "accepted"
            },
            { new: true }
        );

        if (!delivery) {
            return res.status(400).json({
                message: "Delivery already assigned or unavailable"
            });
        }

        rider.isAvailable = false;
        await rider.save();

        publishEvent("delivery.accepted", {
            deliveryId: delivery._id,
            orderId: delivery.orderId,
            riderId: rider._id
        });

        res.json({
            message: "Delivery accepted successfully",
            delivery
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// UPDATE DELIVERY STATUS
exports.updateDeliveryStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const allowedStatus = [
            "picked_up",
            "delivered"
        ];

        if (!allowedStatus.includes(status)) {
            return res.status(400).json({
                message: "Invalid delivery status"
            });
        }

        const delivery = await Delivery.findOne({
            _id: req.params.id,
            riderId: req.riderId
        });

        if (!delivery) {
            return res.status(404).json({
                message: "Delivery not found"
            });
        }

        if (
            (status === "picked_up" && delivery.status !== "accepted") ||
            (status === "delivered" && delivery.status !== "picked_up")
        ) {
            return res.status(400).json({
                message: "Invalid status transition"
            });
        }

        delivery.status = status;
        await delivery.save();

        if (status === "delivered") {
            await Rider.findByIdAndUpdate(req.riderId, {
                isAvailable: true
            });
        }

        publishEvent(`delivery.${status}`, {
            deliveryId: delivery._id,
            orderId: delivery.orderId,
            riderId: req.riderId
        });

        res.json({
            message: "Delivery status updated",
            delivery
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
