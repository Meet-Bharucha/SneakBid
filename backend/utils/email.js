// import nodemailer from "nodemailer"

// const transporter = nodemailer.createTransport({
//   host: process.env.SMTP_HOST,
//   port: Number(process.env.SMTP_PORT || 587),
//   secure: false,
//   auth: {
//     user: process.env.SMTP_USER,
//     pass: process.env.SMTP_PASS,
//   },
// })

// export async function sendMail({ to, subject, html, text }) {
//   if (!process.env.SMTP_FROM) {
//     throw new Error("SMTP_FROM is not set")
//   }
//   const info = await transporter.sendMail({
//     from: process.env.SMTP_FROM,
//     to,
//     subject,
//     text,
//     html,
//   })
//   return info
// }


import nodemailer from "nodemailer";

// Create transporter using environment SMTP config
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

/**
 * Generate a professional HTML email for auction secret code
 * @param {string} code - The secret code
 * @param {string} auctionName - Name of the auction
 * @returns {string} HTML string
 */
export const auctionCodeTemplate = (code, auctionName) => `
<div style="font-family: 'Segoe UI', sans-serif; background: #f7f7f7; padding: 20px;">
  <div style="max-width: 600px; margin: auto; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
    <div style="background: linear-gradient(90deg, #2dd4bf, #ff6a3d); padding: 20px; text-align: center; color: #fff;">
      <h1 style="margin: 0; font-size: 24px;">SneakBid Auction Access</h1>
    </div>
    <div style="padding: 30px; color: #111;">
      <p style="font-size: 16px;">Hello,</p>
      <p style="font-size: 16px;">You requested access to the auction: <strong>${auctionName}</strong>.</p>
      <p style="font-size: 16px;">Use the secret code below to join:</p>
      <div style="margin: 20px 0; text-align: center;">
        <span style="display: inline-block; padding: 15px 25px; font-size: 22px; letter-spacing: 2px; background: #2dd4bf; color: #fff; border-radius: 8px; font-weight: bold;">${code}</span>
      </div>
      <p style="font-size: 14px; color: #555;">This code is valid only for this auction and will expire once used.</p>
      <p style="font-size: 16px;">Good luck and happy bidding!</p>
    </div>
    <div style="background: #f3f3f3; padding: 15px; text-align: center; font-size: 12px; color: #888;">
      &copy; 2025 SneakBid. All rights reserved.
    </div>
  </div>
</div>
`;

/**
 * Send an email
 * @param {Object} options - Options for email
 * @param {string} options.to - Recipient email
 * @param {string} options.subject - Email subject
 * @param {string} [options.text] - Plain text version
 * @param {string} [options.html] - HTML version
 */
export async function sendMail({ to, subject, html, text }) {
  if (!process.env.SMTP_FROM) {
    throw new Error("SMTP_FROM is not set");
  }

  try {
    const info = await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to,
      subject,
      text: text || "Please view this email in an HTML-compatible client.",
      html,
    });
    console.log("Email sent:", info.messageId);
    return info;
  } catch (err) {
    console.error("Error sending email:", err);
    throw err;
  }
}
