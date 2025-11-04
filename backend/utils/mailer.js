// backend/utils/mailer.js
import nodemailer from "nodemailer";

export const sendResetEmail = async (to, link) => {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: process.env.SMTP_PORT == 465, // true for 465

    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
  // console.log("transporter", transporter)
  // console.log("smtp", process.env.SMTP_USER)
  transporter.verify((error, success) => {
    if (error) console.error("SMTP Error:", error);
    else console.log("SMTP Server is ready to take messages");
  });

  await transporter.sendMail({
    from: `"Meeting Suite" <${process.env.SMTP_USER}>`,
    to,
    subject: "Reset your password",
    html: `<p>Click below to reset your password:</p><a href="${link}">${link}</a>`,
  });
};
