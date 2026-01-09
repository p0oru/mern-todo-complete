import dotenv from 'dotenv';
// Load environment variables first
dotenv.config();

import express, { Request, Response } from 'express';
import cors from 'cors';
import connectDB from './db';
import taskRoutes from './routes/taskRoutes';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/tasks', taskRoutes);

// Root route
app.get('/', (req: Request, res: Response) => {
  res.send('Server is running');
});

// Only start server if not in test mode
if (process.env.NODE_ENV !== 'test') {
  connectDB().then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on http://localhost:${PORT}`);
    });
  });
}

export { app, connectDB };
