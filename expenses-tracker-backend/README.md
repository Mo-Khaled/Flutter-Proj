# Expenses Tracker Backend

A complete Node.js + Express + MySQL backend for a Mobile Expenses Tracker application.

## Features

- JWT authentication (register/login)
- Password hashing with bcryptjs
- Category management (income/expense)
- Expense CRUD with category and date filters
- Monthly budget management
- Reports and statistics:
  - total expenses
  - total income
  - remaining budget
  - monthly expense summary
- Input validation with express-validator
- Global error handling middleware

## Tech Stack

- Node.js
- Express.js
- MySQL
- Sequelize ORM
- JWT (jsonwebtoken)
- bcryptjs
- dotenv
- express-validator
- cors
- nodemon

## Project Structure

```
expenses-tracker-backend/
├── src/
│   ├── config/db.js
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── services/
│   ├── utils/
│   └── app.js
├── database/
│   ├── schema.sql
│   └── seed.sql
├── .env
├── package.json
└── server.js
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables in `.env`:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=expenses_tracker_db
DB_USER=root
DB_PASSWORD=your_mysql_password
JWT_SECRET=replace_with_a_strong_secret
JWT_EXPIRES_IN=7d
```

Important:

- Do not keep placeholder values for `DB_PASSWORD` or `JWT_SECRET`.
- Prefer creating a dedicated app user instead of using root.

3. Create schema and seed sample data:

```sql
SOURCE database/create_app_user.sql;
SOURCE database/schema.sql;
SOURCE database/seed.sql;
```

Then update `.env` to:

```env
DB_USER=expenses_user
DB_PASSWORD=Expenses@123
```

4. Start development server:

```bash
npm run dev
```

## Authentication

Use `Authorization` header for protected endpoints:

```text
Authorization: Bearer <jwt_token>
```

## API Endpoints

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`

### Categories

- `GET /api/categories`
- `POST /api/categories`
- `PUT /api/categories/:id`
- `DELETE /api/categories/:id`

### Expenses

- `GET /api/expenses`
- `GET /api/expenses/category/:categoryId`
- `GET /api/expenses/range?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD`
- `POST /api/expenses`
- `PUT /api/expenses/:id`
- `DELETE /api/expenses/:id`

### Budgets

- `GET /api/budgets`
- `GET /api/budgets/current`
- `GET /api/budgets/status/current`
- `POST /api/budgets`
- `PUT /api/budgets/:id`

### Reports

- `GET /api/expenses/reports/total-expenses`
- `GET /api/expenses/reports/total-income`
- `GET /api/expenses/reports/remaining-budget`
- `GET /api/expenses/reports/monthly-summary?year=2026`
- `GET /api/expenses/reports/overview?month=4&year=2026`

## Notes for Flutter Integration

- Base URL example: `http://10.0.2.2:5000/api` for Android emulator.
- Store JWT token securely on device and include it in all protected requests.
- API responses use JSON and include `success`, `message` (when relevant), and `data`.
