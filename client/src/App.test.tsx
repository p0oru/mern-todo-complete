import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import axios from 'axios';
import App from './App';

// Mock axios
jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('App Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Header Rendering', () => {
    it('should render the "My Tasks" header correctly', async () => {
      // Mock empty tasks response
      mockedAxios.get.mockResolvedValueOnce({ data: [] });

      render(<App />);

      // Check that the header is rendered
      const header = screen.getByRole('heading', { name: /my tasks/i });
      expect(header).toBeInTheDocument();
      expect(header).toHaveTextContent('My Tasks');
    });
  });

  describe('Add Task Functionality', () => {
    it('should add a new task when typing and clicking Add Task button', async () => {
      // Mock empty initial tasks
      mockedAxios.get.mockResolvedValueOnce({ data: [] });

      // Mock POST response for new task
      const newTask = {
        _id: '123',
        title: 'Learn Testing',
        completed: false,
      };
      mockedAxios.post.mockResolvedValueOnce({ data: newTask });

      render(<App />);

      // Wait for loading to complete
      await waitFor(() => {
        expect(screen.queryByText('Loading tasks...')).not.toBeInTheDocument();
      });

      // Find the input and type a task
      const input = screen.getByPlaceholderText(/what needs to be done/i);
      fireEvent.change(input, { target: { value: 'Learn Testing' } });

      // Verify input has the value
      expect(input).toHaveValue('Learn Testing');

      // Find and click the Add Task button
      const addButton = screen.getByRole('button', { name: /add task/i });
      expect(addButton).not.toBeDisabled();
      fireEvent.click(addButton);

      // Wait for the task to appear in the list
      await waitFor(() => {
        expect(screen.getByText('Learn Testing')).toBeInTheDocument();
      });

      // Verify axios.post was called with correct data
      expect(mockedAxios.post).toHaveBeenCalledWith(
        'http://localhost:5000/api/tasks',
        { title: 'Learn Testing' }
      );

      // Verify input is cleared after adding
      expect(input).toHaveValue('');
    });

    it('should disable Add Task button when input is empty', async () => {
      mockedAxios.get.mockResolvedValueOnce({ data: [] });

      render(<App />);

      await waitFor(() => {
        expect(screen.queryByText('Loading tasks...')).not.toBeInTheDocument();
      });

      const addButton = screen.getByRole('button', { name: /add task/i });
      expect(addButton).toBeDisabled();
    });
  });
});
