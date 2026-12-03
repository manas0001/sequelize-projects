const express = require('express');
const db = require('./utils/db-connection');
const User = require('./models/usersModel');
const userRouter = require('./routes/userRoutes');
const busesRouter = require('./routes/busesRoutes');
const Buses = require('./models/busesModel');

const app = express();

app.use(express.json());

app.use('/users', userRouter);
app.use('/buses', busesRouter);

User.sync({ alter: true })
  .then(() => {
    app.listen(3000, console.log('Server is running'));
  })
  .catch(error => console.log(error));

Buses.sync().then(() => console.log('Buses created'));
