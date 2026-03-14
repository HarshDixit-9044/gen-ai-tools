import dotenv from "dotenv";
dotenv.config();

import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.GOOGLE_USER,
    pass: process.env.GOOGLE_APP_PASSWORD
  }
});

export async function sendEmail({ to, subject, html, text="" }) {
  try {
    const info = await transporter.sendMail({
      from: process.env.GOOGLE_USER,
      to,
      subject,
      text,
      html
    });

    console.log(" Email sent:", info.messageId);

    return "email sent successfully,to" + to;
  } catch (error) {
    console.error(" Email error:", error);
  }
}