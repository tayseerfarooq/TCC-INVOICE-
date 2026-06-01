/**
 * Quick Outlook SMTP test — run with: node test-email.js
 * Delete this file after confirming email works.
 */

require('dotenv').config();
const nodemailer = require('nodemailer');

const {
  EMAIL_HOST = 'smtp.office365.com',
  EMAIL_PORT = '587',
  EMAIL_USER,
  EMAIL_PASS,
  EMAIL_FROM,
} = process.env;

if (!EMAIL_USER || !EMAIL_PASS) {
  console.error('❌ EMAIL_USER or EMAIL_PASS is missing in .env');
  process.exit(1);
}

const transporter = nodemailer.createTransport({
  host: EMAIL_HOST,
  port: Number(EMAIL_PORT),
  secure: false,
  requireTLS: true,
  auth: { user: EMAIL_USER, pass: EMAIL_PASS },
  tls: { ciphers: 'SSLv3' },
});

(async () => {
  console.log(`\n📤 Testing SMTP connection to ${EMAIL_HOST}:${EMAIL_PORT}...`);

  try {
    await transporter.verify();
    console.log('✅ SMTP connection verified — credentials are correct!\n');

    console.log(`📧 Sending test email to ${EMAIL_USER}...`);
    const info = await transporter.sendMail({
      from: EMAIL_FROM || EMAIL_USER,
      to: EMAIL_USER,           // sends the test email back to itself
      subject: '✅ TCC Email Test — Outlook SMTP Working',
      text: 'This is a test email sent from the Checklist Co. server via Outlook SMTP.',
      html: '<h2>✅ Email is working!</h2><p>Outlook SMTP is correctly configured on the TCC server.</p>',
    });

    console.log('✅ Email sent successfully!');
    console.log('   Message ID:', info.messageId);
    console.log('\n🎉 All good — Outlook SMTP is fully set up!\n');
  } catch (err) {
    console.error('\n❌ SMTP Error:', err.message);
    if (err.code === 'EAUTH') {
      console.error('   → Wrong username or password. If MFA is on, use an App Password.');
    } else if (err.code === 'ECONNREFUSED') {
      console.error('   → Could not connect to smtp.office365.com:587. Check firewall/network.');
    } else {
      console.error('   Full error:', err);
    }
    process.exit(1);
  }
})();
