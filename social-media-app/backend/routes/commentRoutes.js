const express = require('express');
const { createComment, getComments } = require('../controller/commentController');
const router = express.Router();

router.post('/', createComment);
router.get('/:postId', getComments);

module.exports = router;
