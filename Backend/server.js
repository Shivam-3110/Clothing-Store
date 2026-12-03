require('dotenv').config();
const express = require('express');
const connectDB = require('./src/config/db');
import authRoutes from './src/routes/auth.routes.js'
const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

app.use('/api/auth', authRoutes);

connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
