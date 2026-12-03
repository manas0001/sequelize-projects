const Buses = require('../models/busesModel');
const { Op, where } = require('sequelize');

const addBus = async (req, res) => {
  try {
    const { busnumber, totalseats, availableseats } = req.body;
    const bus = await Buses.create({
      busnumber,
      totalseats,
      availableseats,
    });

    console.log('Added Bus: ', bus);
    res.status(201).json({ message: 'Created Bus', bus });
  } catch (error) {
    console.log('Error in addBus: ', error);
    res.status(500).json({ message: error.message, error });
  }
};

const busWithAvailableSeats = async (req, res) => {
  try {
    const { seats } = req.params;

    const buses = await Buses.findAll({
      where: {
        availableseats: {
          [Op.gt]: seats,
        },
      },
    });

    if (!buses) {
      console.log('No buses found');
      return res.send('No buses found');
    }

    console.log('Fetched buses: ', buses);
    res.send(buses);
  } catch (error) {
    console.log('Error in getBusesbyId: ', error);
    res.status(500).send(error);
  }
};

module.exports = {
  addBus,
  busWithAvailableSeats,
};
