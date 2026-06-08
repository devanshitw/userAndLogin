import { User } from '../models/User.js';
import bcrypt from 'bcryptjs';
import AppError from '../utils/AppError.js';
import { generateToken, verifyToken } from '../utils/token.js';

const authService = {
  register: async (name, email, password, age) => {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new AppError(400, 'User already exists');
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ name, email, password: hashedPassword, age, isLoggedIn: true });
    await user.save();

    const token = generateToken(user._id);
    return { status: 201, message: 'User registered successfully', token };
  },

  login: async (email, password) => {
    const user = await User.findOne({ email });
    if (!user || !user.password) {
      throw new AppError(400, 'Invalid email or password');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new AppError(400, 'Invalid email or password');
    }

    await User.findByIdAndUpdate(user._id, { isLoggedIn: true });
    const token = generateToken(user._id);
    return { status: 200, message: 'Login successful', token };
  },

  logout: async (token) => {
    const decoded = verifyToken(token);
    if (!decoded || !decoded.id) {
      throw new AppError(401, 'Invalid token');
    }

    await User.findByIdAndUpdate(decoded.id, { isLoggedIn: false });
    return { status: 200, message: 'Logout successful' };
  },
};

export default authService;
