import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const transporter = nodemailer.createTransport({
  service: 'gmail', // or your email service
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

class EmailService {
  async sendPasswordResetEmail(email, resetToken) {
    const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Password Reset Request',
      html: `
        <h2>Password Reset</h2>
        <p>You requested a password reset. Click the link below to reset your password:</p>
        <a href="${resetUrl}">Reset Password</a>
        <p>This link will expire in 1 hour.</p>
        <p>If you didn't request this, please ignore this email.</p>
      `
    };

    try {
      await transporter.sendMail(mailOptions);
      console.log('Password reset email sent to:', email);
    } catch (error) {
      console.error('Error sending password reset email:', error);
      throw new Error('Failed to send password reset email');
    }
  }

  async sendPurchaseConfirmation(email, ticket) {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Purchase Confirmation',
      html: `
        <h2>Thank you for your purchase!</h2>
        <p>Your order has been successfully processed.</p>
        <p><strong>Ticket Code:</strong> ${ticket.code}</p>
        <p><strong>Total Amount:</strong> $${ticket.amount}</p>
        <p><strong>Purchase Date:</strong> ${ticket.purchase_datetime}</p>
        <p>Products purchased:</p>
        <ul>
          ${ticket.products.map(item => `<li>${item.product.title} - Quantity: ${item.quantity} - Price: $${item.price}</li>`).join('')}
        </ul>
      `
    };

    try {
      await transporter.sendMail(mailOptions);
      console.log('Purchase confirmation email sent to:', email);
    } catch (error) {
      console.error('Error sending purchase confirmation email:', error);
      throw new Error('Failed to send purchase confirmation email');
    }
  }
}

export default new EmailService();
