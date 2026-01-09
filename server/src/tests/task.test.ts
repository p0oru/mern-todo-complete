import request from 'supertest';
import { app } from '../index';
import Task from '../models/Task';

describe('Task API', () => {
  // Clean up test data after each test
  afterEach(async () => {
    await Task.deleteMany({ title: /^Test Task/ });
  });

  describe('POST /api/tasks', () => {
    it('should create a new task in the database', async () => {
      const taskData = { title: 'Test Task - POST' };

      const response = await request(app)
        .post('/api/tasks')
        .send(taskData)
        .expect('Content-Type', /json/)
        .expect(201);

      // Verify response structure
      expect(response.body).toHaveProperty('_id');
      expect(response.body.title).toBe(taskData.title);
      expect(response.body.completed).toBe(false);

      // Verify task was saved to database
      const savedTask = await Task.findById(response.body._id);
      expect(savedTask).not.toBeNull();
      expect(savedTask?.title).toBe(taskData.title);
    });

    it('should return 400 if title is missing', async () => {
      const response = await request(app)
        .post('/api/tasks')
        .send({})
        .expect('Content-Type', /json/)
        .expect(400);

      expect(response.body.message).toBe('Title is required');
    });
  });

  describe('DELETE /api/tasks/:id', () => {
    it('should successfully remove a task from the database', async () => {
      // First, create a task to delete
      const task = await Task.create({ title: 'Test Task - DELETE' });
      const taskId = task._id.toString();

      // Verify task exists
      const existingTask = await Task.findById(taskId);
      expect(existingTask).not.toBeNull();

      // Delete the task
      const response = await request(app)
        .delete(`/api/tasks/${taskId}`)
        .expect('Content-Type', /json/)
        .expect(200);

      expect(response.body.message).toBe('Task deleted successfully');

      // Verify task was removed from database
      const deletedTask = await Task.findById(taskId);
      expect(deletedTask).toBeNull();
    });

    it('should return 404 if task does not exist', async () => {
      const fakeId = '507f1f77bcf86cd799439011';

      const response = await request(app)
        .delete(`/api/tasks/${fakeId}`)
        .expect('Content-Type', /json/)
        .expect(404);

      expect(response.body.message).toBe('Task not found');
    });
  });
});
