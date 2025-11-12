import userModel from '../dao/models/userModel.js';
import bcrypt from 'bcrypt';

class UserRepository {
  async createUser(userData) {
    try {
      const hashedPassword = bcrypt.hashSync(userData.password, 10);
      const user = new userModel({
        ...userData,
        password: hashedPassword,
      });
      return await user.save();
    } catch (error) {
      throw new Error(`Error creating user: ${error.message}`);
    }
  }

  async getUserById(id) {
    try {
      return await userModel.findById(id).populate('cart');
    } catch (error) {
      throw new Error(`Error getting user: ${error.message}`);
    }
  }

  async getUserByEmail(email) {
    try {
      return await userModel.findOne({ email }).populate('cart');
    } catch (error) {
      throw new Error(`Error getting user by email: ${error.message}`);
    }
  }

  async getAllUsers() {
    try {
      return await userModel.find().populate('cart');
    } catch (error) {
      throw new Error(`Error getting all users: ${error.message}`);
    }
  }

  async updateUser(id, userData) {
    try {
      if (userData.password) {
        userData.password = bcrypt.hashSync(userData.password, 10);
      }
      return await userModel.findByIdAndUpdate(id, userData, { new: true }).populate('cart');
    } catch (error) {
      throw new Error(`Error updating user: ${error.message}`);
    }
  }

  async deleteUser(id) {
    try {
      return await userModel.findByIdAndDelete(id);
    } catch (error) {
      throw new Error(`Error deleting user: ${error.message}`);
    }
  }

  async setResetToken(email, resetToken, resetTokenExpiry) {
    try {
      return await userModel.findOneAndUpdate(
        { email },
        { resetToken, resetTokenExpiry },
        { new: true }
      );
    } catch (error) {
      throw new Error(`Error setting reset token: ${error.message}`);
    }
  }

  async getUserByResetToken(resetToken) {
    try {
      return await userModel.findOne({
        resetToken,
        resetTokenExpiry: { $gt: new Date() }
      });
    } catch (error) {
      throw new Error(`Error getting user by reset token: ${error.message}`);
    }
  }

  async updatePassword(id, newPassword) {
    try {
      const hashedPassword = bcrypt.hashSync(newPassword, 10);
      return await userModel.findByIdAndUpdate(id, {
        password: hashedPassword,
        resetToken: null,
        resetTokenExpiry: null
      }, { new: true });
    } catch (error) {
      throw new Error(`Error updating password: ${error.message}`);
    }
  }

  validatePassword(password, hashedPassword) {
    return bcrypt.compareSync(password, hashedPassword);
  }
}

export default new UserRepository();
