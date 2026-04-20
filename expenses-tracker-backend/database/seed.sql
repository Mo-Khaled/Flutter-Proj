USE expenses_tracker_db;

-- Password for this seeded user is: Password123!
INSERT INTO users (name, email, password)
VALUES ('Demo User', 'demo@example.com', '$2a$10$NVJQrYHuBr0.JJjW1v28YuDQ78PRjOy.bww34ucM2bj/BgwOeqN4e');

INSERT INTO categories (name, type, user_id)
VALUES
  ('Salary', 'income', 1),
  ('Freelancing', 'income', 1),
  ('Food', 'expense', 1),
  ('Transport', 'expense', 1),
  ('Entertainment', 'expense', 1);

INSERT INTO expenses (amount, description, date, category_id, user_id)
VALUES
  (1500.00, 'Monthly salary', '2026-04-01', 1, 1),
  (200.00, 'Freelance UI task', '2026-04-10', 2, 1),
  (15.50, 'Lunch', '2026-04-11', 3, 1),
  (8.00, 'Taxi', '2026-04-12', 4, 1),
  (22.00, 'Movie ticket', '2026-04-13', 5, 1);

INSERT INTO budgets (amount_limit, month, year, user_id)
VALUES
  (500.00, 4, 2026, 1);
