const sequelize = require('../utils/db-connection');
const { DataTypes } = require('sequelize');

const Posts = sequelize.define('Posts', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  link: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.STRING,
  },
});

module.exports = Posts;
