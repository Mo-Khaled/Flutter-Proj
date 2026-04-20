const { Op } = require('sequelize');
const { Expense, Category, Budget } = require('../models');

const buildDateFilter = ({ month, year, startDate, endDate }) => {
  if (startDate && endDate) {
    return {
      [Op.between]: [startDate, endDate]
    };
  }

  if (month && year) {
    const m = Number(month);
    const y = Number(year);
    const firstDay = new Date(Date.UTC(y, m - 1, 1));
    const lastDay = new Date(Date.UTC(y, m, 0));
    const from = firstDay.toISOString().slice(0, 10);
    const to = lastDay.toISOString().slice(0, 10);

    return {
      [Op.between]: [from, to]
    };
  }

  if (startDate) {
    return {
      [Op.gte]: startDate
    };
  }

  if (endDate) {
    return {
      [Op.lte]: endDate
    };
  }

  return null;
};

const getTotalByCategoryType = async (userId, type, filters = {}) => {
  const where = { user_id: userId };
  const dateFilter = buildDateFilter(filters);

  if (dateFilter) {
    where.date = dateFilter;
  }

  const records = await Expense.findAll({
    where,
    include: [
      {
        model: Category,
        where: { type },
        attributes: ['id', 'type'],
        required: true
      }
    ]
  });

  return records.reduce((sum, record) => sum + Number(record.amount), 0);
};

const getMonthlyExpenseSummary = async (userId, year) => {
  const y = Number(year);
  const from = `${y}-01-01`;
  const to = `${y}-12-31`;

  const records = await Expense.findAll({
    where: {
      user_id: userId,
      date: {
        [Op.between]: [from, to]
      }
    },
    include: [
      {
        model: Category,
        where: { type: 'expense' },
        attributes: ['id', 'type'],
        required: true
      }
    ],
    attributes: ['amount', 'date']
  });

  const months = Array.from({ length: 12 }, (_, index) => ({
    month: index + 1,
    total: 0
  }));

  records.forEach((record) => {
    const monthIndex = new Date(record.date).getUTCMonth();
    months[monthIndex].total += Number(record.amount);
  });

  return months.map((item) => ({
    month: item.month,
    total: Number(item.total.toFixed(2))
  }));
};

const getBudgetStatus = async (userId, month, year) => {
  const budget = await Budget.findOne({
    where: {
      user_id: userId,
      month,
      year
    }
  });

  const totalExpenses = await getTotalByCategoryType(userId, 'expense', {
    month,
    year
  });

  const limit = budget ? Number(budget.amount_limit) : 0;
  const exceeded = budget ? totalExpenses > limit : false;

  return {
    budgetId: budget ? budget.id : null,
    amountLimit: limit,
    totalExpenses: Number(totalExpenses.toFixed(2)),
    remainingBudget: Number((limit - totalExpenses).toFixed(2)),
    exceeded
  };
};

module.exports = {
  getTotalByCategoryType,
  getMonthlyExpenseSummary,
  getBudgetStatus
};
