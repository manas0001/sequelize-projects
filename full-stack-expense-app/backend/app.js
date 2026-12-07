const express = require('express');
const cors = require('cors');
const db = require('./utils/db-connection');

const expenseRouter = require('./routes/expenseRouter');

const app = express();

app.use(express.json());

app.use(cors());

app.use('/expenses', expenseRouter);

db.sync()
  .then(() => {
    console.log('Connected to Database');
    app.listen(3000, () => console.log('Server is running on port 3000'));
  })
  .catch(error => {
    console.log(error.message);
  });
