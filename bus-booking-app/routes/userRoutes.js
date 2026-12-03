const express = require('express');
const { addUser, getAll, getUserById } = require('../controller/usersController');

const router = express.Router();

router.post('/', addUser);
router.get('/', getAll);
router.get('/:id', getUserById);

module.exports = router;
