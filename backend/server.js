require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const User = require('./models/User');

const app = express();
app.use(express.json());
app.use(cors());

// Connect DB
connectDB(process.env.MONGO_URI).then(async () => {
  console.log('Mongo connected');
  // ensure admin exists
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (adminEmail && adminPassword) {
    const existing = await User.findOne({ email: adminEmail });
    if (!existing) {
      const u = new User({ email: adminEmail, password: adminPassword });
      await u.save();
      console.log('Created admin user from .env');
    }
  }
}).catch(err => console.error('DB error', err));

// Routes
app.use('/api/admin', require('./routes/contact'));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/agents', require('./routes/agents'));
app.use('/api/upload', require('./routes/upload'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
