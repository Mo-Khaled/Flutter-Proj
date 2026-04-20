const { Category } = require('../models');

const getCategories = async (req, res, next) => {
  try {
    const categories = await Category.findAll({
      where: { user_id: req.user.id },
      order: [['id', 'DESC']]
    });

    return res.status(200).json({
      success: true,
      data: categories
    });
  } catch (error) {
    return next(error);
  }
};

const createCategory = async (req, res, next) => {
  try {
    const { name, type } = req.body;

    const category = await Category.create({
      name,
      type,
      user_id: req.user.id
    });

    return res.status(201).json({
      success: true,
      message: 'Category created successfully.',
      data: category
    });
  } catch (error) {
    return next(error);
  }
};

const updateCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, type } = req.body;

    const category = await Category.findOne({
      where: {
        id,
        user_id: req.user.id
      }
    });

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Category not found.'
      });
    }

    category.name = name ?? category.name;
    category.type = type ?? category.type;
    await category.save();

    return res.status(200).json({
      success: true,
      message: 'Category updated successfully.',
      data: category
    });
  } catch (error) {
    return next(error);
  }
};

const deleteCategory = async (req, res, next) => {
  try {
    const { id } = req.params;

    const category = await Category.findOne({
      where: {
        id,
        user_id: req.user.id
      }
    });

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Category not found.'
      });
    }

    await category.destroy();

    return res.status(200).json({
      success: true,
      message: 'Category deleted successfully.'
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory
};
