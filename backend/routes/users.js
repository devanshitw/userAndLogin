import express from 'express';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { validateUser } from '../middleware/userValidation.js';
import { validateToken } from '../middleware/validate.js';
import {
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  createUser,
} from '../controllers/userController.js';

const router = express.Router();

// Get all users    
router.get('/', validateToken, asyncHandler(getUsers));
// Get a user by ID
router.get('/:id', validateToken, asyncHandler(getUserById));
// Update a user
router.put('/:id', validateToken, validateUser, asyncHandler(updateUser));
// Delete a user
router.delete('/:id', validateToken, asyncHandler(deleteUser));
// Create a new user
router.post('/', validateToken, validateUser, asyncHandler(createUser));

export default router;