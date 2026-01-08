// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

// Import Routes
const productRoutes = require('./routes/products');
const contentRoutes = require('./routes/content');

const app = express();
const PORT = process.env.PORT || 5000;

// FIX: Mongoose strictQuery
mongoose.set('strictQuery', false);

// Create uploads directory if not exists
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
  console.log('Uploads directory created');
}

// Middlewares
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use('/uploads', express.static(uploadsDir));

// Routes
app.use('/api/products', productRoutes);
app.use('/api/content', contentRoutes);

// Connect MongoDB
mongoose.connect('mongodb://localhost:27017/everestStore', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log('MongoDB Connected');
})
.catch(err => {
  console.error('MongoDB Error:', err.message);
  process.exit(1);
});

// Start Server
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════╗
║  🚀 Everest Electronics Server     ║
╠════════════════════════════════════╣
║  Server: http://localhost:${PORT}  ║
╚════════════════════════════════════╝
  `);
});