
const Rider = require("../models/Rider");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER RIDER
exports.registerRider = async (req, res) => {
    try {
        const {
            name,
            email,
            phone,
            password,
            vehicleNumber,
            vehicleType
        } = req.body;

        const existingRider = await Rider.findOne({ email });

        if (existingRider) {
            return res.status(400).json({
                message: "Rider already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const rider = await Rider.create({
            name,
            email,
            phone,
            password: hashedPassword,
            vehicleNumber,
            vehicleType
        });

        res.status(201).json({
            message: "Rider registered successfully",
            riderId: rider._id
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// RIDER LOGIN
exports.loginRider = async (req, res) => {
    try {
        const { email, password } = req.body;

        const rider = await Rider.findOne({ email });

        if (!rider) {
            return res.status(404).json({
                message: "Rider not found"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            rider.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid password"
            });
        }

        const token = jwt.sign(
            { id: rider._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.json({
            message: "Login successful",
            token,
            rider: {
                id: rider._id,
                name: rider.name,
                email: rider.email
            }
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// GET RIDER PROFILE
exports.getProfile = async (req, res) => {
    try {
        const rider = await Rider.findById(req.riderId)
            .select("-password");

        if (!rider) {
            return res.status(404).json({
                message: "Rider not found"
            });
        }

        res.json(rider);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// UPDATE AVAILABILITY
exports.updateAvailability = async (req, res) => {
    try {
        const { isAvailable } = req.body;

        const rider = await Rider.findByIdAndUpdate(
            req.riderId,
            { isAvailable },
            { new: true }
        ).select("-password");

        if (!rider) {
            return res.status(404).json({
                message: "Rider not found"
            });
        }

        res.json({
            message: "Availability updated",
            isAvailable: rider.isAvailable
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// UPDATE RIDER LOCATION
exports.updateLocation = async (req, res) => {
    try {
        const { latitude, longitude } = req.body;

        const rider = await Rider.findByIdAndUpdate(
            req.riderId,
            {
                location: {
                    latitude,
                    longitude
                }
            },
            { new: true }
        );

        if (!rider) {
            return res.status(404).json({
                message: "Rider not found"
            });
        }

        res.json({
            message: "Location updated successfully",
            location: rider.location
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
