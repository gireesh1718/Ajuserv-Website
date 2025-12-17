// server.js

const express = require('express');
const bodyParser = require('body-parser'); // optional if needed for JSON
const nodemailer = require('nodemailer');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 8501;

// Middleware
app.use(express.json());
app.use(cors({
  origin: function (origin, callback) {
    const allowedOrigins = [
      'http://103.69.28.100:14501',
      'https://ajuserv.com',
      'http://172.16.150.115:8501',
    ];
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('CORS not allowed for this origin'));
    }
  }
}));

// Email Transporter
const createTransporter = () => {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    },
    tls: {
      rejectUnauthorized: false
    }
  });
};

// Email Validator
const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// POST: Contact form endpoint
app.post('/send-email', async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  if (!isValidEmail(email)) {
    return res.status(400).json({ message: 'Invalid email format' });
  }

  try {
    const transporter = createTransporter();
    const mailOptions = {
      from: `"Website Contact" <${process.env.EMAIL_USER}>`,
      to: 'ajuservitsolutions@gmail.com',
      subject: `New Contact: ${subject}`,
      html: `
        <h3>Contact Details</h3>
            <table border="1" style="border-collapse: collapse; width: 100%;">
                <tr>
                    <td style="padding: 8px; border: 1px solid #ddd;"><b>Full Name:</b></td>
                    <td style="padding: 8px; border: 1px solid #ddd;">${name}</td>
                </tr>
                <tr>
                    <td style="padding: 8px; border: 1px solid #ddd;"><b>Email Address:</b></td>
                    <td style="padding: 8px; border: 1px solid #ddd;">${email}</td>
                </tr>
                <tr>
                    <td style="padding: 8px; border: 1px solid #ddd;"><b>Subject:</b></td>
                    <td style="padding: 8px; border: 1px solid #ddd;">${subject}</td>
                </tr>
                <tr>
                    <td style="padding: 8px; border: 1px solid #ddd;"><b>Message:</b></td>
                    <td style="padding: 8px; border: 1px solid #ddd;"><pre style="white-space: pre-wrap; margin: 0;">${message}</pre></td>
                </tr>
            </table>
            <p>This email was sent from the contact form on your website.</p>
        `
 
    };

    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: 'Message sent successfully!' });

  } catch (error) {
    console.error('Email error:', error);
    res.status(500).json({ message: 'Error sending message', error: error.message });
  }
});

// Serve frontend (Angular) in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../dist/AjuservWebsite')));

  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../dist/AjuservWebsite/index.html'));
  });
}

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).send('Server is healthy');
});

// Start the server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});
