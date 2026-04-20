const User = require('./user.model');
const Category = require('./category.model');
const Expense = require('./expense.model');
const Budget = require('./budget.model');

let initialized = false;

const initializeModels = () => {
  if (initialized) {
    return;
  }

  User.hasMany(Category, { foreignKey: 'user_id', onDelete: 'CASCADE' });
  Category.belongsTo(User, { foreignKey: 'user_id' });

  User.hasMany(Expense, { foreignKey: 'user_id', onDelete: 'CASCADE' });
  Expense.belongsTo(User, { foreignKey: 'user_id' });

  User.hasMany(Budget, { foreignKey: 'user_id', onDelete: 'CASCADE' });
  Budget.belongsTo(User, { foreignKey: 'user_id' });

  Category.hasMany(Expense, { foreignKey: 'category_id', onDelete: 'CASCADE' });
  Expense.belongsTo(Category, { foreignKey: 'category_id' });

  initialized = true;
};

module.exports = {
  User,
  Category,
  Expense,
  Budget,
  initializeModels
};
