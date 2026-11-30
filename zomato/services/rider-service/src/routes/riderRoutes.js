
const express = require("express");

const router = express.Router();

const {
    registerRider,
    loginRider,
    getProfile,
    updateAvailability,
    updateLocation
} = require("../controllers/riderController");

const auth = require("../middleware/auth");

router.post("/register", registerRider);

router.post("/login", loginRider);

router.get("/profile", auth, getProfile);

router.patch("/availability", auth, updateAvailability);

router.patch("/location", auth, updateLocation);

module.exports = router;
