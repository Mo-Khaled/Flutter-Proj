const express = require('express');
const { body, param, query } = require('express-validator');

const {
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
} = require('../controllers/expense.controller');
const { protect } = require('../middleware/auth.middleware');
const { handleValidationErrors } = require('../middleware/validation.middleware');

const router = express.Router();

router.use(protect);

router.get('/', getExpenses);

router.get(
  '/category/:categoryId',
  [param('categoryId').isInt({ min: 1 }).withMessage('Invalid category ID.')],
  handleValidationErrors,
  getExpensesByCategory
);

router.get(
  '/range',
  [
    query('startDate').isISO8601().withMessage('startDate must be a valid date.'),
    query('endDate').isISO8601().withMessage('endDate must be a valid date.')
  ],
  handleValidationErrors,
  getExpensesByDateRange
);

router.post(
  '/',
  [
    body('amount').isFloat({ min: 0.01 }).withMessage('Amount must be greater than 0.'),
    body('description').optional().isString().withMessage('Description must be text.'),
    body('date').isISO8601().withMessage('Date must be valid.'),
    body('category_id').isInt({ min: 1 }).withMessage('Invalid category ID.')
  ],
  handleValidationErrors,
  addExpense
);

router.put(
  '/:id',
  [
    param('id').isInt({ min: 1 }).withMessage('Invalid expense ID.'),
    body('amount').optional().isFloat({ min: 0.01 }).withMessage('Amount must be greater than 0.'),
    body('description').optional().isString().withMessage('Description must be text.'),
    body('date').optional().isISO8601().withMessage('Date must be valid.'),
    body('category_id').optional().isInt({ min: 1 }).withMessage('Invalid category ID.')
  ],
  handleValidationErrors,
  updateExpense
);

router.delete(
  '/:id',
  [param('id').isInt({ min: 1 }).withMessage('Invalid expense ID.')],
  handleValidationErrors,
  deleteExpense
);

router.get('/reports/total-expenses', getTotalExpenses);
router.get('/reports/total-income', getTotalIncome);
router.get('/reports/remaining-budget', getRemainingBudget);
router.get('/reports/monthly-summary', getMonthlySummary);
router.get('/reports/overview', getOverviewReport);

module.exports = router;
