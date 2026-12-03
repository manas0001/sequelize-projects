const { DataTypes } = require('sequelize');
const sequelize = require('../utils/db-connection');

const Buses = sequelize.define('Buses', {
  busnumber: {
    type: DataTypes.STRING,
  },
  totalseats: {
    type: DataTypes.INTEGER,
  },
  availableseats: {
    type: DataTypes.INTEGER,
  },
});

module.exports = Buses;
