// Validaciones para los datos de usuario

export const validateUserData = (userData) => {
  const errors = [];

  if (!userData.first_name || userData.first_name.trim() === '') {
    errors.push('first_name is required');
  }

  if (!userData.last_name || userData.last_name.trim() === '') {
    errors.push('last_name is required');
  }

  if (!userData.email || userData.email.trim() === '') {
    errors.push('email is required');
  } else if (!isValidEmail(userData.email)) {
    errors.push('email format is invalid');
  }

  if (!userData.age || userData.age < 0 || userData.age > 150) {
    errors.push('age is required and must be between 0 and 150');
  }

  if (!userData.password || userData.password.length < 6) {
    errors.push('password is required and must be at least 6 characters long');
  }

  if (!userData.cart || userData.cart.trim() === '') {
    errors.push('cart is required');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

export const validateLoginData = (loginData) => {
  const errors = [];

  if (!loginData.email || loginData.email.trim() === '') {
    errors.push('email is required');
  } else if (!isValidEmail(loginData.email)) {
    errors.push('email format is invalid');
  }

  if (!loginData.password || loginData.password === '') {
    errors.push('password is required');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export default {
  validateUserData,
  validateLoginData,
  isValidEmail,
};
