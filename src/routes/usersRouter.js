import express from 'express';
import userManager from '../dao/userDBManager.js';
import { isAuthenticated, authorizeAdmin } from '../middlewares/auth.js';

const router = express.Router();

// Obtener todos los usuarios (solo admin)
router.get('/', authorizeAdmin, async (req, res) => {
  try {
    const users = await userManager.getAllUsers();
    res.json({ status: 'success', users });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

// Obtener usuario por id (admin o el propio usuario)
router.get('/:id', isAuthenticated, async (req, res) => {
  try {
    const { id } = req.params;
    const requesterId = req.user?.id || req.user?._id;

    // Si no es admin y no coincide con el id solicitado, denegar
    if (req.user.role !== 'admin' && String(requesterId) !== String(id)) {
      return res.status(403).json({ status: 'error', message: 'Forbidden' });
    }

    const user = await userManager.getUserById(id);
    if (!user) return res.status(404).json({ status: 'error', message: 'User not found' });
    res.json({ status: 'success', user });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

// Actualizar usuario (el propio usuario o admin)
router.put('/:id', isAuthenticated, async (req, res) => {
  try {
    const { id } = req.params;
    const requesterId = req.user?.id || req.user?._id;

    if (req.user.role !== 'admin' && String(requesterId) !== String(id)) {
      return res.status(403).json({ status: 'error', message: 'Forbidden' });
    }

    const updated = await userManager.updateUser(id, req.body);
    res.json({ status: 'success', user: updated });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

// Eliminar usuario (solo admin)
router.delete('/:id', authorizeAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await userManager.deleteUser(id);
    if (!deleted) return res.status(404).json({ status: 'error', message: 'User not found' });
    res.json({ status: 'success', message: 'User deleted' });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

export default router;
