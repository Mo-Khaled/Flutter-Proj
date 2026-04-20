const express = require('express');
const { body, param } = require('express-validator');

const {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory
} = require('../controllers/category.controller');
const { protect } = require('../middleware/auth.middleware');
const { handleValidationErrors } = require('../middleware/validation.middleware');

const router = express.Router();

router.use(protect);

router.get('/', getCategories);

router.post(
  '/',
  [
    body('name').trim().notEmpty().withMessage('Category name is required.'),
    body('type').isIn(['income', 'expense']).withMessage('Type must be income or expense.')
  ],
  handleValidationErrors,
  createCategory
);

router.put(
  '/:id',
  [
    param('id').isInt({ min: 1 }).withMessage('Invalid category ID.'),
    body('name').optional().trim().notEmpty().withMessage('Category name cannot be empty.'),
    body('type').optional().isIn(['income', 'expense']).withMessage('Type must be income or expense.')
  ],
  handleValidationErrors,
  updateCategory
);

router.delete(
  '/:id',
  [param('id').isInt({ min: 1 }).withMessage('Invalid category ID.')],
  handleValidationErrors,
  deleteCategory
);

module.exports = router;
