CREATE DATABASE IF NOT EXISTS expenses_tracker_db;
USE expenses_tracker_db;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  type ENUM('income', 'expense') NOT NULL,
  user_id INT NOT NULL,
  CONSTRAINT fk_categories_user FOREIGN KEY (user_id)
    REFERENCES users(id)
    ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS expenses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  amount DECIMAL(10,2) NOT NULL,
  description VARCHAR(255),
  date DATE NOT NULL,
  category_id INT NOT NULL,
  user_id INT NOT NULL,
  CONSTRAINT fk_expenses_category FOREIGN KEY (category_id)
    REFERENCES categories(id)
    ON DELETE CASCADE,
  CONSTRAINT fk_expenses_user FOREIGN KEY (user_id)
    REFERENCES users(id)
    ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS budgets (
  id INT AUTO_INCREMENT PRIMARY KEY,
  amount_limit DECIMAL(10,2) NOT NULL,
  month INT NOT NULL,
  year INT NOT NULL,
  user_id INT NOT NULL,
  UNIQUE KEY uq_budget_user_month_year (user_id, month, year),
  CONSTRAINT fk_budgets_user FOREIGN KEY (user_id)
    REFERENCES users(id)
    ON DELETE CASCADE
);
