const Member = require('../models/Member');
const { notifyOwner } = require('../utils/sendEmail');

exports.createMember = async (req, res) => {
  const { name, email, phone, plan, goal, message } = req.body;
  const member = await Member.create({ name, email, phone, plan, goal, message });
  notifyOwner(member).catch((e) => console.error('Email failed:', e.message));
  res.status(201).json({ message: 'Thanks! We will contact you soon.' });
};

exports.getMembers = async (req, res) => {
  const { status, search } = req.query;
  const query = {};
  if (status) query.status = status;
  if (search) {
    const rx = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    query.$or = [{ name: rx }, { email: rx }, { phone: rx }];
  }
  const members = await Member.find(query).sort({ createdAt: -1 });
  const stats = {
    total: await Member.countDocuments(),
    new: await Member.countDocuments({ status: 'new' }),
    contacted: await Member.countDocuments({ status: 'contacted' }),
    joined: await Member.countDocuments({ status: 'joined' }),
  };
  res.json({ members, stats });
};

exports.updateStatus = async (req, res) => {
  const member = await Member.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true, runValidators: true }
  );
  if (!member) return res.status(404).json({ message: 'Member not found' });
  res.json(member);
};

exports.deleteMember = async (req, res) => {
  const member = await Member.findByIdAndDelete(req.params.id);
  if (!member) return res.status(404).json({ message: 'Member not found' });
  res.json({ message: 'Deleted' });
};