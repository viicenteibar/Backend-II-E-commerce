import passport from 'passport';
import LocalStrategy from 'passport-local';
import JWTStrategy from 'passport-jwt';
import userManager from '../dao/userDBManager.js';
import jwtUtil from '../utils/jwtUtil.js';

const JWTExtract = JWTStrategy.ExtractJwt;

// Estrategia Local para login
passport.use(
  'login',
  new LocalStrategy.Strategy(
    {
      usernameField: 'email',
      passwordField: 'password',
    },
    async (email, password, done) => {
      try {
        const user = await userManager.getUserByEmail(email);
        if (!user) {
          return done(null, false, { message: 'User not found' });
        }

        if (!userManager.validatePassword(password, user.password)) {
          return done(null, false, { message: 'Invalid password' });
        }

        return done(null, user);
      } catch (error) {
        return done(error);
      }
    }
  )
);

// Estrategia JWT para validar tokens
passport.use(
  'jwt',
  new JWTStrategy.Strategy(
    {
      jwtFromRequest: JWTExtract.fromAuthHeaderAsBearerToken(),
      secretOrKey: process.env.JWT_SECRET || 'your-secret-key-change-in-production',
    },
    async (payload, done) => {
      try {
        const user = await userManager.getUserById(payload.id);
        if (user) {
          return done(null, user);
        }
        return done(null, false);
      } catch (error) {
        return done(error);
      }
    }
  )
);

// Estrategia Current para obtener el usuario actual
passport.use(
  'current',
  new JWTStrategy.Strategy(
    {
      jwtFromRequest: JWTExtract.fromAuthHeaderAsBearerToken(),
      secretOrKey: process.env.JWT_SECRET || 'your-secret-key-change-in-production',
    },
    async (payload, done) => {
      try {
        const user = await userManager.getUserById(payload.id);
        if (user) {
          return done(null, {
            id: user._id,
            first_name: user.first_name,
            last_name: user.last_name,
            email: user.email,
            age: user.age,
            role: user.role,
            cart: user.cart,
          });
        }
        return done(null, false);
      } catch (error) {
        return done(error);
      }
    }
  )
);

export default passport;
