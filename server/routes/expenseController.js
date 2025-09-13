const prisma = require('../prisma/client');

const getExpenses = async (req, res) => {
  const expenses = await prisma.expense.findMany({ include: { vendor: true } });
  res.json(expenses);
};

const createExpense = async (req, res) => {
  const { type, amount, vendorId, dueDate, status, notes } = req.body;
  const newExpense = await prisma.expense.create({
    data: { type, amount, vendorId, dueDate: new Date(dueDate), status, notes }
  });
  res.status(201).json(newExpense);
};

module.exports = { getExpenses, createExpense };
