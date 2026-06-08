import AppError from '../utils/AppError.js';
import { User } from '../models/User.js';
import { paginate } from '../utils/pagination.js';

const userService = {
  getUsers: async (page, limit, query) => {
    const paginateUsers = paginate(User);
    return await paginateUsers(page, limit, query);
  },

  getUserById: async (id) => {
    const user = await User.findById(id);
    if (!user) {
      throw new AppError(404, 'User not found');
    }

    return { status: 200, data: user, message: 'User retrieved successfully' };
  },

  updateUser: async (id, name, email, age) => {
    if (email) {
      const emailExists = await User.findOne({ email, _id: { $ne: id } });
      if (emailExists) {
        throw new AppError(400, 'Email already exists');
      }
    }

    const updateData = {};
    if (name) updateData.name = name;
    if (email) updateData.email = email;
    if (age) updateData.age = age;

    const user = await User.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!user) {
      throw new AppError(404, 'User not found');
    }

    return { status: 200, data: user, message: 'User updated successfully' };
  },

  deleteUser: async (id) => {
    const user = await User.findByIdAndDelete(id);
    if (!user) {
      throw new AppError(404, 'User not found');
    }

    return { status: 200, message: 'User deleted successfully' };
  },

  createUser: async (name, email, age) => {
    const emailExists = await User.findOne({ email });
    if (emailExists) {
      throw new AppError(400, 'Email already exists');
    }

    const user = await User.create({ name, email, age });
    return { status: 201, data: user, message: 'User created successfully' };
  },
};

export default userService;