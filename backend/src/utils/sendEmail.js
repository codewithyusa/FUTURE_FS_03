const nodemailer = require('nodemailer');

exports.notifyOwner = async (m) => {
  const { EMAIL_USER, EMAIL_PASS, OWNER_EMAIL } = process.env;
  if (!EMAIL_USER || !EMAIL_PASS) return;
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: EMAIL_USER, pass: EMAIL_PASS },
  });
  await transporter.sendMail({
    from: `IronPeak Fitness <${EMAIL_USER}>`,
    to: OWNER_EMAIL || EMAIL_USER,
    subject: `New member request: ${m.name}`,
    text: `Name: ${m.name}\nEmail: ${m.email}\nPhone: ${m.phone}\nPlan: ${m.plan}\nGoal: ${m.goal}\nMessage: ${m.message}`,
  });
};