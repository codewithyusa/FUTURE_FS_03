require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Admin = require('../models/Admin');

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  const email = process.env.ADMIN_EMAIL.toLowerCase();
  if (await Admin.findOne({ email })) {
    console.log('Admin already exists');
  } else {
    const password = await bcrypt.hash(process.env.ADMIN_PASSWORD, 12);
    await Admin.create({ email, password });
    console.log('Admin created:', email);
  }
  await mongoose.disconnect();
})();