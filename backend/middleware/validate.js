import AppError from '../utils/AppError.js';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const requiredString = (label) => (value) => {
  if (!value || typeof value !== 'string' || !value.trim()) {
    return `${label} is required`;
  }
  return null;
};

const validateEmail = (value) => {
  if (!value || typeof value !== 'string' || !emailRegex.test(value)) {
    return 'Invalid email address';
  }
  return null;
};

const validatePassword = (value) => {
  if (!value || typeof value !== 'string' || value.length < 6) {
    return 'Password must be at least 6 characters long';
  }
  return null;
};

const validateAge = (value) => {
  const numericAge = Number(value);
  if (!value || Number.isNaN(numericAge) || numericAge <= 0) {
    return 'Age must be a positive number';
  }
  return null;
};

const runValidators = (validators, data) => {
  const errors = [];

  for (const [field, validator] of Object.entries(validators)) {
    const error = validator(data[field]);
    if (error) errors.push(error);
  }

  if (errors.length) {
    throw new AppError(400, errors.join(', '));
  }
};

export const validateRegister = (req, res, next) => {
  runValidators(
    {
      name: requiredString('Name'),
      email: validateEmail,
      password: validatePassword,
      age: validateAge,
    },
    req.body
  );
  next();
};

export const validateLogin = (req, res, next) => {
  runValidators(
    {
      email: validateEmail,
      password: validatePassword,
    },
    req.body
  );
  next();
};

export const validateLogout = (req, res, next) => {
  runValidators(
    {
      token: requiredString('Token'),
    },
    req.body
  );
  next();
};

export const validateUser = (req, res, next) => {
  runValidators(
    {
      name: requiredString('Name'),
      email: validateEmail,
      age: validateAge,
    },
    req.body
  );
  next();
};

export const validateToken = (req, res, next) => {
  const authorization = req.headers.authorization;

  if (!authorization || !authorization.startsWith('Bearer ')) {
    throw new AppError(401, 'Authorization token missing');
  }

  req.token = authorization.split(' ')[1];
  next();
};
    