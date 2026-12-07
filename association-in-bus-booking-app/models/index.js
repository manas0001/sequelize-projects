const Bookings = require('./bookingModel');
const Buses = require('./busModel');
const Users = require('./userModel');

// One to many association -> user, bookings

Users.hasMany(Bookings, { foreignKey: 'userId' });
Bookings.belongsTo(Users, { foreignKey: 'userId' });

// One to many association -> bus, bookings

Buses.hasMany(Bookings, { foreignKey: 'busId' });
Bookings.belongsTo(Buses, { foreignKey: 'busId' });

module.exports = {
  Bookings,
  Buses,
  Users,
};
