const express = require('express');
const { addBus, busWithAvailableSeats } = require('../controller/busController');
const router = express.Router();

router.post('/', addBus);
router.get('/available/:seats', busWithAvailableSeats);

module.exports = router;
