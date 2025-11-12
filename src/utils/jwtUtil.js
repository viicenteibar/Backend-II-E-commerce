import jwt from 'jsonwebtoken';

const SECRET_KEY = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

class JWTUtil {
  generateToken(user) {
    const payload = {
      id: user._id,
      email: user.email,
      first_name: user.first_name,
      last_name: user.last_name,
      role: user.role,
    };

    return jwt.sign(payload, SECRET_KEY, { expiresIn: '24h' });
  }

  verifyToken(token) {
    try {
      return jwt.verify(token, SECRET_KEY);
    } catch (error) {
      throw new Error(`Invalid token: ${error.message}`);
    }
  }

  decodeToken(token) {
    return jwt.decode(token);
  }
}

export default new JWTUtil();
