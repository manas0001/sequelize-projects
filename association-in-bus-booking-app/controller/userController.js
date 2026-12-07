const { Bookings } = require('../models');
const Users = require('../models/userModel');

const addUser = async (req, res) => {
  try {
    const { name, email } = req.body;
    const user = await Users.create({
      name,
      email,
    });
    console.log(user);
    res.status(201).json({ message: 'Success', user });
  } catch (error) {
    console.log(error);
    res.send(error.message);
  }
};

const getUserWithBookings = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await Users.findByPk(id, { include: Bookings });

    console.log(user);
    res.status(200).json({ message: 'Success', user });
  } catch (error) {
    console.log(error);
    res.send(error.message);
  }
};

module.exports = { addUser, getUserWithBookings };
