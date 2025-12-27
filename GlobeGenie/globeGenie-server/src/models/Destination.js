const mongoose = require('mongoose');

const destinationSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    image: {
        type: String,
        required: true,
    },
    rating: {
        type: Number,
        required: true,
        default: 0,
    },
    tags: [{
        type: String,
    }],
}, {
    timestamps: true,
});

const Destination = mongoose.model('Destination', destinationSchema);

module.exports = Destination;
