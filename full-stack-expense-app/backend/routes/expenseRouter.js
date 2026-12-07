const express = require('express');
const { addExpense, getAllExpense, deleteExpense } = require('../controller/expenseController');
const router = express.Router();

router.post('/', addExpense);
router.get('/', getAllExpense);
router.delete('/:id', deleteExpense);

module.exports = router;
