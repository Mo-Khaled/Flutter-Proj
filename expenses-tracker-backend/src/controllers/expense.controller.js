const { Op } = require('sequelize');
const { Category, Expense } = require('../models');
const {
  getTotalByCategoryType,
  getMonthlyExpenseSummary,
  getBudgetStatus
} = require('../services/expense.service');

const buildExpenseWhere = (userId, query) => {
  const where = { user_id: userId };
  const { category_id: categoryId, start_date: startDate, end_date: endDate } = query;

  if (categoryId) {
    where.category_id = categoryId;
  }

  if (startDate && endDate) {
    where.date = { [Op.between]: [startDate, endDate] };
  } else if (startDate) {
    where.date = { [Op.gte]: startDate };
  } else if (endDate) {
    where.date = { [Op.lte]: endDate };
  }

  return where;
};

const getExpenses = async (req, res, next) => {
  try {
    const where = buildExpenseWhere(req.user.id, req.query);

    const expenses = await Expense.findAll({
      where,
      include: [{ model: Category, attributes: ['id', 'name', 'type'] }],
      order: [['date', 'DESC'], ['id', 'DESC']]
    });

    return res.status(200).json({
      success: true,
      data: expenses
    });
  } catch (error) {
    return next(error);
  }
};

const addExpense = async (req, res, next) => {
  try {
    const { amount, description, date, category_id: categoryId } = req.body;

    const category = await Category.findOne({
      where: {
        id: categoryId,
        user_id: req.user.id
      }
    });

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Category not found for this user.'
      });
    }

    const expense = await Expense.create({
      amount,
      description,
      date,
      category_id: categoryId,
      user_id: req.user.id
    });

    return res.status(201).json({
      success: true,
      message: 'Expense added successfully.',
      data: expense
    });
  } catch (error) {
    return next(error);
  }
};

const updateExpense = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { amount, description, date, category_id: categoryId } = req.body;

    const expense = await Expense.findOne({
      where: {
        id,
        user_id: req.user.id
      }
    });

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: 'Expense not found.'
      });
    }

    if (categoryId) {
      const category = await Category.findOne({
        where: {
          id: categoryId,
          user_id: req.user.id
        }
      });

      if (!category) {
        return res.status(404).json({
          success: false,
          message: 'Category not found for this user.'
        });
      }

      expense.category_id = categoryId;
    }

    expense.amount = amount ?? expense.amount;
    expense.description = description ?? expense.description;
    expense.date = date ?? expense.date;

    await expense.save();

    return res.status(200).json({
      success: true,
      message: 'Expense updated successfully.',
      data: expense
    });
  } catch (error) {
    return next(error);
  }
};

const deleteExpense = async (req, res, next) => {
  try {
    const { id } = req.params;

    const expense = await Expense.findOne({
      where: {
        id,
        user_id: req.user.id
      }
    });

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: 'Expense not found.'
      });
    }

    await expense.destroy();

    return res.status(200).json({
      success: true,
      message: 'Expense deleted successfully.'
    });
  } catch (error) {
    return next(error);
  }
};

const getExpensesByCategory = async (req, res, next) => {
  try {
    const { categoryId } = req.params;

    const expenses = await Expense.findAll({
      where: {
        user_id: req.user.id,
        category_id: categoryId
      },
      include: [{ model: Category, attributes: ['id', 'name', 'type'] }],
      order: [['date', 'DESC'], ['id', 'DESC']]
    });

    return res.status(200).json({
      success: true,
      data: expenses
    });
  } catch (error) {
    return next(error);
  }
};

const getExpensesByDateRange = async (req, res, next) => {
  try {
    const { startDate, endDate } = req.query;

    const expenses = await Expense.findAll({
      where: {
        user_id: req.user.id,
        date: {
          [Op.between]: [startDate, endDate]
        }
      },
      include: [{ model: Category, attributes: ['id', 'name', 'type'] }],
      order: [['date', 'DESC'], ['id', 'DESC']]
    });

    return res.status(200).json({
      success: true,
      data: expenses
    });
  } catch (error) {
    return next(error);
  }
};

const getTotalExpenses = async (req, res, next) => {
  try {
    const total = await getTotalByCategoryType(req.user.id, 'expense', {
      month: req.query.month,
      year: req.query.year,
      startDate: req.query.startDate,
      endDate: req.query.endDate
    });

    return res.status(200).json({
      success: true,
      data: {
        totalExpenses: Number(total.toFixed(2))
      }
    });
  } catch (error) {
    return next(error);
  }
};

const getTotalIncome = async (req, res, next) => {
  try {
    const total = await getTotalByCategoryType(req.user.id, 'income', {
      month: req.query.month,
      year: req.query.year,
      startDate: req.query.startDate,
      endDate: req.query.endDate
    });

    return res.status(200).json({
      success: true,
      data: {
        totalIncome: Number(total.toFixed(2))
      }
    });
  } catch (error) {
    return next(error);
  }
};

const getRemainingBudget = async (req, res, next) => {
  try {
    const now = new Date();
    const month = Number(req.query.month) || now.getUTCMonth() + 1;
    const year = Number(req.query.year) || now.getUTCFullYear();

    const status = await getBudgetStatus(req.user.id, month, year);

    return res.status(200).json({
      success: true,
      data: {
        month,
        year,
        ...status
      }
    });
  } catch (error) {
    return next(error);
  }
};

const getMonthlySummary = async (req, res, next) => {
  try {
    const year = Number(req.query.year) || new Date().getUTCFullYear();
    const summary = await getMonthlyExpenseSummary(req.user.id, year);

    return res.status(200).json({
      success: true,
      data: {
        year,
        months: summary
      }
    });
  } catch (error) {
    return next(error);
  }
};

const getOverviewReport = async (req, res, next) => {
  try {
    const now = new Date();
    const month = Number(req.query.month) || now.getUTCMonth() + 1;
    const year = Number(req.query.year) || now.getUTCFullYear();

    const [totalExpenses, totalIncome, budgetStatus, monthlySummary] = await Promise.all([
      getTotalByCategoryType(req.user.id, 'expense', { month, year }),
      getTotalByCategoryType(req.user.id, 'income', { month, year }),
      getBudgetStatus(req.user.id, month, year),
      getMonthlyExpenseSummary(req.user.id, year)
    ]);

    return res.status(200).json({
      success: true,
      data: {
        month,
        year,
        totalExpenses: Number(totalExpenses.toFixed(2)),
        totalIncome: Number(totalIncome.toFixed(2)),
        remainingBudget: budgetStatus.remainingBudget,
        budgetExceeded: budgetStatus.exceeded,
        monthlyExpenseSummary: monthlySummary
      }
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getExpenses,
  addExpense,
  updateExpense,
  deleteExpense,
  getExpensesByCategory,
  getExpensesByDateRange,
  getTotalExpenses,
  getTotalIncome,
  getRemainingBudget,
  getMonthlySummary,
  getOverviewReport
};
