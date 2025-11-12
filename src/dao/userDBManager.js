import userModel from './models/userModel.js';
import bcrypt from 'bcrypt';

class UserDBManager {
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

  validatePassword(password, hashedPassword) {
    return bcrypt.compareSync(password, hashedPassword);
  }
}

export default new UserDBManager();
