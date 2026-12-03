const sequelize = require('../utils/db-connection');
const { DataTypes } = require('sequelize');

const Bookings = sequelize.define('Bookings', {
  customerid: {
    type: DataTypes.STRING,
  },
  seat_no: {
    type: DataTypes.INTEGER,
  },
  status: {
    type: DataTypes.BOOLEAN,
  },
});

module.exports = Bookings;
