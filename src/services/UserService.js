import UserRepository from '../repositories/UserRepository.js';
import UserDTO from '../dto/UserDTO.js';
import emailService from '../utils/emailService.js';
import crypto from 'crypto';

class UserService {
  async createUser(userData) {
    return await UserRepository.createUser(userData);
  }

  async getUserById(id) {
    return await UserRepository.getUserById(id);
  }

  async getUserByEmail(email) {
    return await UserRepository.getUserByEmail(email);
  }

  async getAllUsers() {
    return await UserRepository.getAllUsers();
  }

  async updateUser(id, userData) {
    return await UserRepository.updateUser(id, userData);
  }

  async deleteUser(id) {
    return await UserRepository.deleteUser(id);
  }

  async getCurrentUser(user) {
    return new UserDTO(user);
  }

  async requestPasswordReset(email) {
    const user = await UserRepository.getUserByEmail(email);
    if (!user) {
      throw new Error('User not found');
    }

    const resetToken = crypto.randomBytes(32).toString('hex');
    const resetTokenExpiry = new Date(Date.now() + 3600000); // 1 hour

    await UserRepository.setResetToken(email, resetToken, resetTokenExpiry);

    await emailService.sendPasswordResetEmail(email, resetToken);

    return { message: 'Password reset email sent' };
  }

  async resetPassword(token, newPassword) {
    const user = await UserRepository.getUserByResetToken(token);
    if (!user) {
      throw new Error('Invalid or expired reset token');
    }

    return await UserRepository.updatePassword(user._id, newPassword);
  }

  validatePassword(password, hashedPassword) {
    return UserRepository.validatePassword(password, hashedPassword);
  }
}

export default new UserService();
