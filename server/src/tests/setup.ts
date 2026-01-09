import mongoose from 'mongoose';
import { connectDB } from '../index';

beforeAll(async () => {
  await connectDB();
});

afterAll(async () => {
  await mongoose.connection.close();
});
