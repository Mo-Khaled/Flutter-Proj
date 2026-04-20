require('dotenv').config();

const app = require('./src/app');
const { connectDB, sequelize } = require('./src/config/db');
const { initializeModels } = require('./src/models');

const PORT = process.env.PORT || 5000;

const validateEnv = () => {
  const missing = [];
  const required = [
    'DB_HOST',
    'DB_PORT',
    'DB_NAME',
    'DB_USER',
    'DB_PASSWORD',
    'JWT_SECRET'
  ];

  required.forEach((key) => {
    if (!process.env[key] || String(process.env[key]).trim() === '') {
      missing.push(key);
    }
  });

  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }

  if (process.env.DB_PASSWORD === 'your_mysql_password') {
    throw new Error('DB_PASSWORD is still a placeholder. Set the real MySQL password in .env.');
  }

  if (process.env.JWT_SECRET === 'replace_with_a_strong_secret') {
    throw new Error('JWT_SECRET is still a placeholder. Set a strong secret in .env.');
  }
};

const startServer = async () => {
  try {
    validateEnv();
    await connectDB();
    initializeModels();
    await sequelize.sync();

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
};

startServer();
