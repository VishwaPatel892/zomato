
const mongoose = require("mongoose");

const riderSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    phone: {
        type: String,
        required: true
    },

    password: {
        type: String,
        required: true
    },

    vehicleNumber: {
        type: String,
        required: true
    },

    vehicleType: {
        type: String,
        enum: ["Bike", "Scooter"],
        default: "Bike"
    },

    isAvailable: {
        type: Boolean,
        default: false
    },

    location: {
        latitude: Number,
        longitude: Number
    }

}, { timestamps: true });

module.exports = mongoose.model("Rider", riderSchema);
