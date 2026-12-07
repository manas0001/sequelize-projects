const express = require('express');
const { addUser, getUserWithBookings } = require('../controller/userController');
const router = express.Router();

router.post('/', addUser);
router.get('/:id/bookings', getUserWithBookings);

module.exports = router;
