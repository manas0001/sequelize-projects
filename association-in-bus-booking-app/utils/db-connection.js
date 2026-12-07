const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('db', 'postgres', '123', {
  dialect: 'postgres',
});

async function connectDB() {
  try {
    await sequelize.authenticate();
  } catch (error) {
    console.log(error);
  }
}

connectDB();

module.exports = sequelize;
