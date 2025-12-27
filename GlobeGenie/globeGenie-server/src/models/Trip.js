const mongoose = require('mongoose');

const tripSchema = new mongoose.Schema({
    user: {
        type: String, // Store Firebase UID
        required: true,
    },
    destination: {
        type: String,
        required: true,
    },
    startDate: {
        type: String,
        required: true,
    },
    duration: {
        type: Number,
        required: true,
    },
    itinerary: {
        type: Array,
        required: true,
    },
}, {
    timestamps: true,
});

const Trip = mongoose.model('Trip', tripSchema);

module.exports = Trip;
