const express = require('express');
const { addBus, getBusWithBookings } = require('../controller/busController');
const router = express.Router();

router.post('/', addBus);
router.get('/:id/bookings', getBusWithBookings);

module.exports = router;
