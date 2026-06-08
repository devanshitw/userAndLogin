import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { User } from './models/User.js';

dotenv.config();

const users = [
  {
    name: 'Alice Johnson',
    email: 'alice@example.com',
    password: 'Password123',
    age: 29,
    gender: 'female',
    city: 'Los Angeles',
    isLoggedIn: false,
  },
  {
    name: 'Daniel Kim',
    email: 'daniel@example.com',
    password: 'Password123',
    age: 32,
    gender: 'male',
    city: 'San Francisco',
    isLoggedIn: false,
  },
  {
    name: 'Priya Patel',
    email: 'priya@example.com',
    password: 'Password123',
    age: 27,
    gender: 'female',
    city: 'Seattle',
    isLoggedIn: false,
  },
  {
    name: 'Michael Brown',
    email: 'michael@example.com',
    password: 'Password123',
    age: 35,
    gender: 'male',
    city: 'Chicago',
    isLoggedIn: false,
  },
  {
    name: 'Sara Lopez',
    email: 'sara@example.com',
    password: 'Password123',
    age: 24,
    gender: 'female',
    city: 'Austin',
    isLoggedIn: false,
  },
  {
    name: 'Matt Green',
    email: 'matt@example.com',
    password: 'Password123',
    age: 30,
    gender: 'male',
    city: 'New York',
    isLoggedIn: false,
  },
];

const seedDatabase = async () => {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    console.error('Missing MONGO_URI in environment');
    process.exit(1);
  }

  await mongoose.connect(mongoUri);
  console.log('Connected to MongoDB for seeding');

  const hashedUsers = await Promise.all(
    users.map(async (user) => ({
      ...user,
      password: await bcrypt.hash(user.password, 10),
    }))
  );

  await User.deleteMany({});
  await User.insertMany(hashedUsers);

  console.log(`Seeded ${hashedUsers.length} users`);
  await mongoose.disconnect();
  process.exit(0);
};

seedDatabase().catch((error) => {
  console.error('Seeding failed:', error);
  process.exit(1);
});
