const express = require('express');
const router = express.Router();
const { getDestinations, seedDestinations } = require('../controllers/destinationController');

router.get('/', getDestinations);
router.post('/seed', seedDestinations);

module.exports = router;
