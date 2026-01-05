const nodemailer = require("nodemailer");

exports.sendMail = async ({ to, subject, text }) => {
  // 🔍 Debug (keep once, remove later)
  console.log("MAIL_HOST:", process.env.MAIL_HOST);
  console.log("MAIL_PORT:", process.env.MAIL_PORT);
  console.log("MAIL_USER:", process.env.MAIL_USER);

  const transporter = nodemailer.createTransport({
    host: process.env.MAIL_HOST,           // smtp.gmail.com
    port: Number(process.env.MAIL_PORT),   // 587
    secure: false,                         // must be false for 587
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS,         // Gmail App Password
    },
    tls: {
      rejectUnauthorized: false,           // ✅ IMPORTANT for Gmail
    },
  });

  // Verify SMTP connection
  await transporter.verify();

  // Send mail
  await transporter.sendMail({
    from: `"Project Tracker" <${process.env.MAIL_USER}>`,
    to,
    subject,
    text,
  });

  console.log("📧 Email sent successfully to:", to);
};
