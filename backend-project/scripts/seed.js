const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config({ path: '../.env' });

const User = require('../models/User');

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected');

    const existing = await User.findOne({ username: 'admin' });
    if (!existing) {
      const hashed = await bcrypt.hash('admin123', 10);
      await User.create({ username: 'admin', password: hashed });
      console.log('Default user created: admin / admin123');
    } else {
      console.log('Default user already exists');
    }

    await mongoose.disconnect();
    console.log('Seed complete');
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
}

seed();
