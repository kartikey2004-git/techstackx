import nodemailer from "nodemailer";

const host = process.env.HOST;
const sendingEmail = process.env.SENDING_EMAIL;
const protocol = process.env.NODE_ENV === "production" ? "https" : "http";

const transporter = nodemailer.createTransport({
  host: process.env.BREVO_SMTP_HOST || "smtp-relay.brevo.com",
  port: Number(process.env.BREVO_SMTP_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.BREVO_SMTP_USER,
    pass: process.env.BREVO_SMTP_KEY,
  },
});

export type EmailPayload = {
  to: string;
  from: string;
  subject: string;
  text: string;
  html: string;
};

export const createResetPasswordEmail = (
  receiverEmail: string,
  resetTokenValue: string
): EmailPayload => {
  const email: EmailPayload = {
    to: receiverEmail,
    from: `${sendingEmail}`,
    subject: "Reset password link",
    text: "Some useless text",
    html: `<p>You are receiving this because you (or someone else) have requested the reset of the password for your account.\n\n Please click on the following link, or paste this into your browser to complete the process:\n\n
  <a href="${protocol}://${host}/login/reset/${resetTokenValue}">${protocol}://${host}/login/reset/${resetTokenValue}</a> \n\n If you did not request this, please ignore this email and your password will remain unchanged.\n </p>`,
  };

  return email;
};

export const createResetConfirmationEmail = (receiverEmail: string): EmailPayload => {
  const email: EmailPayload = {
    to: receiverEmail,
    from: `${sendingEmail}`,
    subject: "Your password has been changed",
    text: "Some useless text",
    html: `<p>This is a confirmation that the password for your account ${receiverEmail} has just been changed. </p>`,
  };

  return email;
};

export const createVerificationEmail = (
  receiverEmail: string,
  verificationTokenValue: string
): EmailPayload => {
  const email: EmailPayload = {
    to: receiverEmail,
    from: `${sendingEmail}`,
    subject: "Email Verification",
    text: "Some uselss text",
    html: `<p>Please verify your account by clicking the link:
  <a href="${protocol}://${host}/account/confirm/${verificationTokenValue}">${protocol}://${host}/account/confirm/${verificationTokenValue}</a> </p>`,
  };

  return email;
};

export const sendEmail = async (email: EmailPayload) => {
  return transporter.sendMail(email);
};

export default {
  createResetPasswordEmail,
  createResetConfirmationEmail,
  createVerificationEmail,
  sendEmail,
};
