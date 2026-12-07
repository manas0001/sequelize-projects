const sequelize = require('../utils/db-connection');
const { DataTypes } = require('sequelize');

const Expense = sequelize.define('Expenses', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  amount: {
    type: DataTypes.INTEGER,
  },
  description: {
    type: DataTypes.STRING,
  },
  category: {
    type: DataTypes.STRING,
  },
});

module.exports = Expense;
