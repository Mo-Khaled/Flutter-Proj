const { Budget } = require('../models');
const { getBudgetStatus } = require('../services/expense.service');

const setBudget = async (req, res, next) => {
  try {
    const { amount_limit: amountLimit, month, year } = req.body;

    const [budget, created] = await Budget.findOrCreate({
      where: {
        user_id: req.user.id,
        month,
        year
      },
      defaults: {
        amount_limit: amountLimit,
        month,
        year,
        user_id: req.user.id
      }
    });

    if (!created) {
      budget.amount_limit = amountLimit;
      await budget.save();
    }

    return res.status(created ? 201 : 200).json({
      success: true,
      message: created ? 'Budget set successfully.' : 'Budget updated successfully.',
      data: budget
    });
  } catch (error) {
    return next(error);
  }
};

const updateBudget = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { amount_limit: amountLimit, month, year } = req.body;

    const budget = await Budget.findOne({
      where: {
        id,
        user_id: req.user.id
      }
    });

    if (!budget) {
      return res.status(404).json({
        success: false,
        message: 'Budget not found.'
      });
    }

    budget.amount_limit = amountLimit ?? budget.amount_limit;
    budget.month = month ?? budget.month;
    budget.year = year ?? budget.year;

    await budget.save();

    return res.status(200).json({
      success: true,
      message: 'Budget updated successfully.',
      data: budget
    });
  } catch (error) {
    return next(error);
  }
};

const getCurrentBudget = async (req, res, next) => {
  try {
    const now = new Date();
    const month = Number(req.query.month) || now.getUTCMonth() + 1;
    const year = Number(req.query.year) || now.getUTCFullYear();

    const budget = await Budget.findOne({
      where: {
        user_id: req.user.id,
        month,
        year
      }
    });

    return res.status(200).json({
      success: true,
      data: budget
    });
  } catch (error) {
    return next(error);
  }
};

const checkCurrentBudgetStatus = async (req, res, next) => {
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

module.exports = {
  setBudget,
  updateBudget,
  getCurrentBudget,
  checkCurrentBudgetStatus
};
