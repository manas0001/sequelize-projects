const sequelize = require('../utils/db-connection');
const { DataTypes } = require('sequelize');

const Bookings = sequelize.define('Bookings', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  userId: {
    type: DataTypes.INTEGER,
  },
  busId: {
    type: DataTypes.INTEGER,
  },
  seatNumber: {
    type: DataTypes.INTEGER,
  },
});

module.exports = Bookings;
