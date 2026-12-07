const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('db', 'postgres', '123', {
  dialect: 'postgres',
});

function connectDB() {
  try {
    sequelize.authenticate();
  } catch (error) {
    console.log(error.message);
  }
}

connectDB();

module.exports = sequelize;
