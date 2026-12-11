require('dotenv').config(); // must stay the first line
const express = require('express');
const path = require('path');
const mongoose = require('mongoose');

const logger = require('./middleware/logger');
const { notFound, errorHandler } = require('./middleware/errorHandler');
const bookRoutes = require('./routes/bookRoutes');
const authRoutes = require('./routes/authRoutes');

const app = express();

// Middleware order matters: body parser BEFORE routes
app.use(express.json());
app.use(logger);

// Serve the front end (public/home.html is the default page)
app.use(express.static(path.join(__dirname, 'public'), { index: 'home.html' }));

// API routes
app.use('/api/books', bookRoutes);
app.use('/api/auth', authRoutes);

// 404 (JSON) then error handler: both LAST
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log(`CampusBooks running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  });
