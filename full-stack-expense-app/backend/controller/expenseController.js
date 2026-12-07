const Expense = require('../models/expenseModel');

const addExpense = async (req, res) => {
  try {
    const { amount, description, category } = req.body.item;
    const expense = await Expense.create({
      amount,
      description,
      category,
    });

    console.log('Expense created: ', expense);
    res.status(201).send(expense);
  } catch (error) {
    console.log(error);
    res.send(error.message);
  }
};

const getAllExpense = async (req, res) => {
  try {
    const expenses = await Expense.findAll();
    if (!expenses.length) {
      console.log('Expense not found');
      res.status(404).send('Expense not found');
    }
    console.log('Expenses: ', expenses);
    res.status(200).json({ expenses });
  } catch (error) {
    console.log(error);
    res.status(500).send(error.message);
  }
};

const deleteExpense = async (req, res) => {
  try {
    const { id } = req.params;
    const expense = await Expense.findByPk(id);
    if (!expense) {
      console.log('Expense not found');
      res.status(404).send('Expense not found');
    }
    await expense.destroy();
    console.log('Expense deleted: ', expense);
    res.status(200).json({ status: 'Success' });
  } catch (error) {
    console.log(error);
    res.status(500).send(error.message);
  }
};

module.exports = {
  addExpense,
  getAllExpense,
  deleteExpense,
};
