import express from 'express';
import passport from 'passport';
import UserService from '../services/UserService.js';
import jwtUtil from '../utils/jwtUtil.js';
import { validateUserData, validateLoginData } from '../utils/validationUtil.js';

const router = express.Router();

// Endpoint para registrar un nuevo usuario
router.post('/register', async (req, res) => {
  try {
    const { first_name, last_name, email, age, password, cart } = req.body;

    // Validar datos
    const validation = validateUserData(req.body);
    if (!validation.isValid) {
      return res.status(400).json({
        status: 'error',
        message: 'Validation error',
        errors: validation.errors,
      });
    }

    // Verificar si el usuario ya existe
    const existingUser = await UserService.getUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({
        status: 'error',
        message: 'User already exists',
      });
    }

    // Crear el nuevo usuario
    const newUser = await UserService.createUser({
      first_name,
      last_name,
      email,
      age,
      password,
      cart,
    });

    res.status(201).json({
      status: 'success',
      message: 'User registered successfully',
      user: {
        id: newUser._id,
        first_name: newUser.first_name,
        last_name: newUser.last_name,
        email: newUser.email,
      },
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message,
    });
  }
});

// Endpoint para login
router.post('/login', passport.authenticate('login', { session: false }), async (req, res) => {
  try {
    const token = jwtUtil.generateToken(req.user);

    res.status(200).json({
      status: 'success',
      message: 'Login successful',
      token,
      user: {
        id: req.user._id,
        first_name: req.user.first_name,
        last_name: req.user.last_name,
        email: req.user.email,
        role: req.user.role,
      },
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message,
    });
  }
});

// Endpoint para obtener el usuario actual
router.get('/current', passport.authenticate('current', { session: false }), async (req, res) => {
  try {
    const userDTO = await UserService.getCurrentUser(req.user);
    res.status(200).json({
      status: 'success',
      user: userDTO,
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message,
    });
  }
});

// Endpoint para logout (opcional)
router.post('/logout', (req, res) => {
  try {
    res.status(200).json({
      status: 'success',
      message: 'Logout successful',
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message,
    });
  }
});

// Endpoint para solicitar recuperación de contraseña
router.post('/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({
        status: 'error',
        message: 'Email is required',
      });
    }

    const result = await UserService.requestPasswordReset(email);
    res.status(200).json({
      status: 'success',
      message: result.message,
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message,
    });
  }
});

// Endpoint para resetear contraseña
router.post('/reset-password', async (req, res) => {
  try {
    const { token, newPassword } = req.body;
    if (!token || !newPassword) {
      return res.status(400).json({
        status: 'error',
        message: 'Token and new password are required',
      });
    }

    const user = await UserService.resetPassword(token, newPassword);
    res.status(200).json({
      status: 'success',
      message: 'Password reset successfully',
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message,
    });
  }
});

export default router;
