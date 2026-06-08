import authService from '../services/authService.js';

export const register = async (req, res) => {
  const { name, email, password, age } = req.body;
  const result = await authService.register(name, email, password, age);
  const { status, ...payload } = result;
  res.status(status).json(payload);
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const result = await authService.login(email, password);
  const { status, ...payload } = result;
  res.status(status).json(payload);
};

export const logout = async (req, res) => {
  const { token } = req.body;
  const result = await authService.logout(token);
  const { status, ...payload } = result;
  res.status(status).json(payload);
};


