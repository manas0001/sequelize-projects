const { Bookings } = require('../models');
const Buses = require('../models/busModel');

const addBus = async (req, res) => {
  try {
    const { busNumber, totalSeats, availableSeats } = req.body;
    const bus = await Buses.create({
      busNumber,
      totalSeats,
      availableSeats,
    });
    console.log(bus);
    res.status(201).json({ message: 'Success', bus });
  } catch (error) {
    console.log(error);
    res.send(error.message);
  }
};

const getBusWithBookings = async (req, res) => {
  try {
    const { id } = req.params;
    const bus = await Buses.findByPk(id, { include: Bookings });

    console.log(bus);
    res.status(200).json({ message: 'Success', bus });
  } catch (error) {
    console.log(error);
    res.send(error.message);
  }
};

module.exports = { addBus, getBusWithBookings };
