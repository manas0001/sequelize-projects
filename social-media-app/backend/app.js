const express = require('express');
const cors = require('cors');
const db = require('./utils/db-connection');
require('./model');

const postRouter = require('./routes/postsRoutes');
const commentRouter = require('./routes/commentRoutes');

const app = express();

app.use(express.json());
app.use(cors());

app.use('/posts', postRouter);
app.use('/comments', commentRouter);

db.sync({ force: true }).then(() => {
  console.log('Commected to database');
  app.listen(3000, () => {
    console.log('Server is running on Port 3000');
  });
});
