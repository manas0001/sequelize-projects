const sequelize = require('../utils/db-connection');
const { DataTypes } = require('sequelize');

const Payments = sequelize.define('Payments', {
  bookingid: {
    type: DataTypes.INTEGER,
  },
  status: DataTypes.STRING,
});

module.exports = Payments;
