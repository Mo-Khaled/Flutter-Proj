const express = require('express');
const { body, param, query } = require('express-validator');

const {
  setBudget,
  updateBudget,
  getCurrentBudget,
  checkCurrentBudgetStatus
} = require('../controllers/budget.controller');
const { protect } = require('../middleware/auth.middleware');
const { handleValidationErrors } = require('../middleware/validation.middleware');

const router = express.Router();

router.use(protect);

router.get(
  '/',
  [
    query('month').optional().isInt({ min: 1, max: 12 }).withMessage('Month must be from 1 to 12.'),
    query('year').optional().isInt({ min: 1970 }).withMessage('Year is invalid.')
  ],
  handleValidationErrors,
  getCurrentBudget
);

router.get(
  '/current',
  [
    query('month').optional().isInt({ min: 1, max: 12 }).withMessage('Month must be from 1 to 12.'),
    query('year').optional().isInt({ min: 1970 }).withMessage('Year is invalid.')
  ],
  handleValidationErrors,
  getCurrentBudget
);

router.get(
  '/status/current',
  [
    query('month').optional().isInt({ min: 1, max: 12 }).withMessage('Month must be from 1 to 12.'),
    query('year').optional().isInt({ min: 1970 }).withMessage('Year is invalid.')
  ],
  handleValidationErrors,
  checkCurrentBudgetStatus
);

router.post(
  '/',
  [
    body('amount_limit').isFloat({ min: 0.01 }).withMessage('amount_limit must be greater than 0.'),
    body('month').isInt({ min: 1, max: 12 }).withMessage('Month must be from 1 to 12.'),
    body('year').isInt({ min: 1970 }).withMessage('Year is invalid.')
  ],
  handleValidationErrors,
  setBudget
);

router.put(
  '/:id',
  [
    param('id').isInt({ min: 1 }).withMessage('Invalid budget ID.'),
    body('amount_limit').optional().isFloat({ min: 0.01 }).withMessage('amount_limit must be greater than 0.'),
    body('month').optional().isInt({ min: 1, max: 12 }).withMessage('Month must be from 1 to 12.'),
    body('year').optional().isInt({ min: 1970 }).withMessage('Year is invalid.')
  ],
  handleValidationErrors,
  updateBudget
);

module.exports = router;
