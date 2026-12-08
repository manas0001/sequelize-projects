const sequelize = require('../utils/db-connection');
const { DataTypes } = require('sequelize');

const Comments = sequelize.define('Comments', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  comment: {
    type: DataTypes.STRING,
  },
});

module.exports = Comments;
