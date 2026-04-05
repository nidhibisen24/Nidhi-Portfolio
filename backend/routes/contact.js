const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Contact = require('../models/Contact');
const nodemailer = require('nodemailer');

// Validation rules
const contactValidation = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }),
  body('email').trim().isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('message').trim().notEmpty().withMessage('Message is required').isLength({ max: 2000 }),
  body('subject').optional().trim().isLength({ max: 200 }),
];

// POST /api/contact
router.post('/', contactValidation, async (req, res) => {
  // Check validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
    });
  }

  const { name, email, subject, message } = req.body;

  try {
    // Save to MongoDB
    const contact = await Contact.create({ name, email, subject, message });

    // Optional: Send email notification
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      try {
        const transporter = nodemailer.createTransport({
          service: 'gmail',
          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
          },
        });

        await transporter.sendMail({
          from: process.env.EMAIL_USER,
          to: process.env.EMAIL_TO || process.env.EMAIL_USER,
          subject: `📬 Portfolio Contact: ${subject || 'New Message'} from ${name}`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <h2 style="color: #6366f1;">New Portfolio Message</h2>
              <table style="width:100%; border-collapse: collapse;">
                <tr><td style="padding:8px; font-weight:bold;">Name:</td><td>${name}</td></tr>
                <tr><td style="padding:8px; font-weight:bold;">Email:</td><td>${email}</td></tr>
                <tr><td style="padding:8px; font-weight:bold;">Subject:</td><td>${subject || 'N/A'}</td></tr>
                <tr><td style="padding:8px; font-weight:bold; vertical-align:top;">Message:</td><td>${message}</td></tr>
              </table>
              <p style="color: #888; font-size: 12px; margin-top: 20px;">Received: ${new Date().toLocaleString()}</p>
            </div>
          `,
        });
      } catch (emailError) {
        console.warn('⚠️ Email send failed (message still saved):', emailError.message);
      }
    }

    res.status(201).json({
      success: true,
      message: "Thanks for reaching out! I'll get back to you soon. 🚀",
      data: { id: contact._id, name: contact.name },
    });
  } catch (error) {
    console.error('Contact save error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.',
    });
  }
});

// GET /api/contact — Admin: fetch all messages
router.get('/', async (req, res) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.json({ success: true, count: messages.length, data: messages });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
