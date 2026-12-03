const User = require('../models/usersModel');

const addUser = async (req, res) => {
  try {
    const { name, email, age } = req.body;
    const user = await User.create({
      name,
      email,
      age,
    });

    console.log('Added user: ', user);
    res.status(201).json({ message: 'Created User', user });
  } catch (error) {
    console.log('Error in addUser: ', error);
    res.status(500).json({ message: error.message, error });
  }
};

const getAll = async (req, res) => {
  try {
    const users = await User.findAll();
    if (!users) {
      console.log('No users found');
      return res.send('No users found');
    }

    console.log('Fetched users: ', users);
    res.send(users);
  } catch (error) {
    console.log('Error in getAll: ', error);
    res.status(500).send(error);
  }
};

const getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findByPk(id);
    if (!user) {
      console.log('No user found');
      return res.send('No user found');
    }

    console.log('Fetched user: ', user);
    res.send(user);
  } catch (error) {
    console.log('Error in getUserbyId: ', error);
    res.status(500).send(error);
  }
};

module.exports = {
  addUser,
  getAll,
  getUserById,
};
