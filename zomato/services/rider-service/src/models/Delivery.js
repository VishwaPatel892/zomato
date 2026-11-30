
const mongoose = require("mongoose");

const deliverySchema = new mongoose.Schema({

    orderId: {
        type: String,
        required: true,
        unique: true
    },

    riderId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Rider",
        default: null
    },

    restaurantId: {
        type: String
    },

    customerId: {
        type: String
    },

    deliveryAddress: {
        type: String
    },

    status: {
        type: String,
        enum: [
            "pending",
            "assigned",
            "accepted",
            "picked_up",
            "delivered",
            "cancelled"
        ],
        default: "pending"
    }

}, { timestamps: true });

module.exports = mongoose.model("Delivery", deliverySchema);
