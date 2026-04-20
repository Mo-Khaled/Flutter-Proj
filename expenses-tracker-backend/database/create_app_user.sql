-- Run this as a privileged MySQL account (e.g., root) once.
CREATE DATABASE IF NOT EXISTS expenses_tracker_db;

CREATE USER IF NOT EXISTS 'expenses_user'@'localhost' IDENTIFIED BY 'Expenses@123';
GRANT ALL PRIVILEGES ON expenses_tracker_db.* TO 'expenses_user'@'localhost';
FLUSH PRIVILEGES;
