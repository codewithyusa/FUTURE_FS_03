const mongoose = require('mongoose');

const memberSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    plan: { type: String, enum: ['Basic', 'Pro', 'Elite'], default: 'Basic' },
    goal: { type: String, trim: true, default: '' },
    message: { type: String, trim: true, default: '' },
    status: { type: String, enum: ['new', 'contacted', 'joined'], default: 'new' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Member', memberSchema);