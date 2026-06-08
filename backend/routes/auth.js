import express from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import {
  validateRegister,
  validateLogin,
  validateLogout,
} from '../middleware/validate.js';
import { register, logout, login } from '../controllers/authController.js';

const router = express.Router();

// Register a new user
router.post('/register', validateRegister, asyncHandler(register));
// Login a user
router.post('/login', validateLogin, asyncHandler(login));
// Logout a user
router.post('/logout', validateLogout, asyncHandler(logout));

export default router;