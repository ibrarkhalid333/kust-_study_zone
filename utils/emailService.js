import nodemailer from "nodemailer";

export async function createTransporter() {
  const testAccount = await nodemailer.createTestAccount(); // Ethereal for dev
  const transporter = nodemailer.createTransport({
    host: "smtp.ethereal.email",
    port: 587,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass,
    },
  });
  return transporter;
}

export async function sendResetEmail(to, code) {
  const transporter = await createTransporter();

  const info = await transporter.sendMail({
    from: '"MyApp Support" <no-reply@myapp.com>',
    to,
    subject: "Your Password Reset Code",
    text: `Your password reset code is ${code}. It expires in 15 minutes.`,
  });

  console.log("Preview URL:", nodemailer.getTestMessageUrl(info));
}