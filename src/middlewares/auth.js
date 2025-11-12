import passport from 'passport';

// Middleware para autenticación con JWT
export const authenticateJWT = passport.authenticate('jwt', { session: false });

// Middleware para obtener usuario actual con JWT
export const authorizeCurrent = passport.authenticate('current', { session: false });

// Middleware para verificar si el usuario es admin
export const authorizeAdmin = (req, res, next) => {
  authenticateJWT(req, res, () => {
    if (req.user && req.user.role === 'admin') {
      next();
    } else {
      res.status(403).json({
        status: 'error',
        message: 'Unauthorized: Admin role required',
      });
    }
  });
};

// Middleware para verificar si el usuario es premium o admin
export const authorizePremium = (req, res, next) => {
  authenticateJWT(req, res, () => {
    if (req.user && (req.user.role === 'admin' || req.user.role === 'premium')) {
      next();
    } else {
      res.status(403).json({
        status: 'error',
        message: 'Unauthorized: Premium or Admin role required',
      });
    }
  });
};

// Middleware para verificar si el usuario está autenticado
export const isAuthenticated = (req, res, next) => {
  authenticateJWT(req, res, (err) => {
    if (err) {
      return res.status(500).json({
        status: 'error',
        message: 'Authentication error',
      });
    }
    if (!req.user) {
      return res.status(401).json({
        status: 'error',
        message: 'Unauthorized: User not authenticated',
      });
    }
    next();
  });
};

export default {
  authenticateJWT,
  authorizeCurrent,
  authorizeAdmin,
  isAuthenticated,
};
