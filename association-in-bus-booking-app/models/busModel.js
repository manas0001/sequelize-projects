const sequelize = require('../utils/db-connection');
const { DataTypes } = require('sequelize');

const Buses = sequelize.define('Buses', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  busNumber: {
    type: DataTypes.STRING,
  },
  totalSeats: {
    type: DataTypes.INTEGER,
  },
  availableSeats: {
    type: DataTypes.INTEGER,
  },
});

module.exports = Buses;
