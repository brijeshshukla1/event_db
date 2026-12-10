import nodemailer from 'nodemailer';
import { env } from '../config/env.js';

const transporter = nodemailer.createTransport({
  host: env.SMTP_HOST,
  port: env.SMTP_PORT,
  // 465 speaks TLS from the first byte; 587 and others upgrade with STARTTLS.
  secure: env.SMTP_PORT === 465,
  auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
});

export function sendMail({ to, subject, text }) {
  return transporter.sendMail({ from: env.MAIL_FROM, to, subject, text });
}
