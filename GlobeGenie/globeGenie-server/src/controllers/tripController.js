const Trip = require('../models/Trip');

// In-memory store for development when DB is not connected
const mockTrips = [];

// @desc    Create a new trip
// @route   POST /api/trips
// @access  Private
const createTrip = async (req, res) => {
    const { destination, startDate, duration, itinerary } = req.body;

    if (!destination || !startDate || !duration || !itinerary) {
        return res.status(400).json({ message: 'Please provide all required fields' });
    }

    try {
        // Check if DB is connected (1 = connected)
        if (require('mongoose').connection.readyState !== 1) {
            console.log('DB not connected, saving to in-memory store');
            const newTrip = {
                _id: 'mock-trip-' + Date.now(),
                user: req.user.uid,
                destination,
                startDate,
                duration,
                itinerary,
                createdAt: new Date()
            };
            mockTrips.unshift(newTrip);
            return res.status(201).json(newTrip);
        }

        const trip = new Trip({
            user: req.user.uid,
            destination,
            startDate,
            duration,
            itinerary,
        });

        const createdTrip = await trip.save();
        res.status(201).json(createdTrip);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get user trips
// @route   GET /api/trips
// @access  Private
const getMyTrips = async (req, res) => {
    try {
        // Check if DB is connected
        if (require('mongoose').connection.readyState !== 1) {
            console.log('DB not connected, fetching from in-memory store');
            const userTrips = mockTrips.filter(trip => trip.user === req.user.uid);
            return res.json(userTrips);
        }

        const trips = await Trip.find({ user: req.user.uid }).sort({ createdAt: -1 });
        res.json(trips);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createTrip,
    getMyTrips,
};
