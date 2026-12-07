const express = require('express');
const db = require('./utils/db-connection');
require('./models');

const userRouter = require('./routes/userRoutes');
const busRouter = require('./routes/busesRoutes');
const bookingRouter = require('./routes/bookingRoutes');

const app = express();

app.use(express.json());

app.use('/users', userRouter);
app.use('/buses', busRouter);
app.use('/bookings', bookingRouter);

app.get('/', (req, res) => {
  res.send('Welcome');
});

db.sync({ alter: true })
  .then(() => {
    console.log('Connected to Database.');
    app.listen(3000, () => {
      console.log('Server is running on port 3000');
    });
  })
  .catch(error => console.log(error));
