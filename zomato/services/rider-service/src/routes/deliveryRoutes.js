
const express = require("express");

const router = express.Router();

const {
    getDeliveries,
    acceptDelivery,
    updateDeliveryStatus
} = require("../controllers/deliveryController");

const auth = require("../middleware/auth");

router.get("/", auth, getDeliveries);

router.patch("/:id/accept", auth, acceptDelivery);

router.patch("/:id/status", auth, updateDeliveryStatus);

module.exports = router;
