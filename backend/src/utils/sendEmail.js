const nodemailer = require("nodemailer");

const sendEmail = async ({ email, subject, html, text }) => {
  try {
    let transporter;

    if (process.env.SMTP_HOST && process.env.SMTP_USER) {
      // Real SMTP Server Config (Gmail, SendGrid, Mailtrap, etc.)
      transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: process.env.SMTP_PORT || 587,
        secure: process.env.SMTP_SECURE === "true",
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });
    } else {
      // Ethereal / Test Transporter for Instant Local & Sandbox Delivery
      const testAccount = await nodemailer.createTestAccount();
      transporter = nodemailer.createTransport({
        host: "smtp.ethereal.email",
        port: 587,
        secure: false,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass,
        },
      });
    }

    const info = await transporter.sendMail({
      from: process.env.FROM_EMAIL || '"PawMart Verification" <noreply@pawmart.com>',
      to: email,
      subject: subject,
      text: text,
      html: html,
    });

    console.log(`✉️ Email OTP Sent to [${email}] | Message ID: ${info.messageId}`);
    if (nodemailer.getTestMessageUrl(info)) {
      console.log(`🔗 Preview Sent Email Online: ${nodemailer.getTestMessageUrl(info)}`);
    }

    return info;
  } catch (error) {
    console.error(`❌ Failed to send email OTP to ${email}:`, error.message);
    throw error;
  }
};

module.exports = sendEmail;
