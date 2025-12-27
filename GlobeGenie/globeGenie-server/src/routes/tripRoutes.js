const express = require('express');
const router = express.Router();
const { createTrip, getMyTrips } = require('../controllers/tripController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
    .post(protect, createTrip)
    .get(protect, getMyTrips);

module.exports = router;
