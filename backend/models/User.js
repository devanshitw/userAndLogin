import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
  },
  age: {
    type: Number,
    required: true,
  },
  gender: {
    type: String,
  },
  city: {
    type: String,
  },
  isLoggedIn: {
    type: Boolean,
    default: false,
  },
});

export const User = mongoose.model('User', userSchema);