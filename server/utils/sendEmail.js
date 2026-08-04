import nodemailer from "nodemailer";

let transporter;

const getTransporter = () => {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }
  return transporter;
};

export const sendEmail = async ({ to, subject, html }) => {
  try {
    const info = await getTransporter().sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to,
      subject,
      html,
    });
    return info;
  } catch (error) {
    // Don't let email failures break the booking flow — just log it.
    console.error("Email send failed:", error.message);
    return null;
  }
};

export const appointmentConfirmedTemplate = ({ patientName, doctorName, date, time }) => `
  <div style="font-family: Arial, sans-serif; max-width: 480px; margin: auto;">
    <h2 style="color:#0d9488;">Appointment Confirmed</h2>
    <p>Hello ${patientName},</p>
    <p>Your appointment with <strong>Dr. ${doctorName}</strong> has been confirmed.</p>
    <table style="margin-top:12px;">
      <tr><td style="padding:4px 12px 4px 0;color:#64748b;">Date</td><td><strong>${date}</strong></td></tr>
      <tr><td style="padding:4px 12px 4px 0;color:#64748b;">Time</td><td><strong>${time}</strong></td></tr>
    </table>
    <p style="margin-top:16px;color:#64748b;">Please arrive 10 minutes early. Thank you for choosing MediCare.</p>
  </div>
`;
