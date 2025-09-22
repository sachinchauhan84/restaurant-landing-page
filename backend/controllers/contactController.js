const Contact = require("../models/Contact");
const nodemailer = require("nodemailer");

exports.submitContact = async (req, res) => {
  const { name, email, comment } = req.body;

  if (!name || !email || !comment) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    // Save to DB
    const newContact = new Contact({ name, email, comment });
    await newContact.save();
    console.log("Saved to DB:", newContact);

    // Send email
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });

    const info = await transporter.sendMail({
      from: `"Restaurant Contact" <${process.env.SMTP_USER}>`,
      to: process.env.RECEIVER_EMAIL,
      subject: `New Contact Form Submission from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nComment: ${comment}`
    });

    console.log("Email sent:", info.messageId);

    res.status(200).json({ message: "Contact submitted successfully" });
  } catch (error) {
    console.error("Error in submitContact:", error);
    res.status(500).json({ message: "Server Error" });
  }
};