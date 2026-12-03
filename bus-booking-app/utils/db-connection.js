const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('db', 'postgres', '123', {
  host: 'localhost',
  dialect: 'postgres',
  logging: true,
});

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('Connected to Databse');
  } catch (error) {
    console.log('Error in connectDB: ', error);
  }
};

connectDB();

module.exports = sequelize;
