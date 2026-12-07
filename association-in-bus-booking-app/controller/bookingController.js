const Bookings = require('../models/bookingModel');

const createBooking = async (req, res) => {
  try {
    const { userId, busId, seatNumber } = req.body;
    const booking = await Bookings.create({
      userId,
      busId,
      seatNumber,
    });
    console.log(booking);
    res.status(201).json({ message: 'Success', booking });
  } catch (error) {
    console.log(error);
    res.send(error.message);
  }
};

module.exports = { createBooking };
