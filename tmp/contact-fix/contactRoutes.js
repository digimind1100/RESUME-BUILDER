const express = require("express");
const nodemailer = require("nodemailer");
const router = express.Router();

router.post("/", async (req, res) => {
  const fields = {};
  for (const [key, limit] of Object.entries({ name: 150, email: 254, subject: 200, message: 10000 })) {
    const value = req.body?.[key];
    if (typeof value !== "string" || !value.trim() || value.trim().length > limit) {
      return res.status(400).json({ error: `Please provide a valid ${key}.` });
    }
    fields[key] = value.trim();
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email) || /[\r\n]/.test(fields.subject + fields.name)) {
    return res.status(400).json({ error: "Please check your email, name, and subject." });
  }

  const required = ["EMAIL_HOST", "EMAIL_PORT", "EMAIL_USER", "EMAIL_PASS", "EMAIL_FROM"];
  const port = Number(process.env.EMAIL_PORT);
  if (required.some((key) => !process.env[key]) || !Number.isInteger(port) || port < 1 || port > 65535) {
    console.error("Contact email configuration is missing or invalid.");
    return res.status(503).json({ error: "Contact service is unavailable. Please email contact@resumebuilder.pk." });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port,
      secure: port === 465,
      auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 20000,
    });
    const result = await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: process.env.CONTACT_EMAIL_TO || "contact@resumebuilder.pk",
      replyTo: fields.email,
      subject: `Contact form: ${fields.subject}`,
      text: `Name: ${fields.name}\nEmail: ${fields.email}\n\n${fields.message}`,
    });
    if (!result.accepted?.length) throw new Error("Recipient not accepted");
    return res.json({ message: "Message sent successfully." });
  } catch (error) {
    console.error("Contact email failed:", error.code || "EMAIL_SEND_FAILED");
    return res.status(502).json({ error: "Unable to send your message. Please try again later or email contact@resumebuilder.pk." });
  }
});

module.exports = router;
