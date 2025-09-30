import express from 'express';
import { body, validationResult } from 'express-validator';
import { authenticateToken } from '../middleware/auth.js';
import { 
  findTasksByUserId, 
  createTask, 
  updateTask, 
  deleteTask, 
  findTaskById 
} from '../utils/database.js';

const router = express.Router();

// Get all tasks for authenticated user
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { search, status, priority } = req.query;
    let tasks = await findTasksByUserId(req.user.userId);
    
    // Apply filters
    if (search) {
      tasks = tasks.filter(task => 
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.description.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    if (status) {
      tasks = tasks.filter(task => task.status === status);
    }
    
    if (priority) {
      tasks = tasks.filter(task => task.priority === priority);
    }

    res.json({ tasks });

  } catch (error) {
    console.error('Fetch tasks error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Create new task
router.post('/', authenticateToken, [
  body('title').trim().isLength({ min: 1 }).withMessage('Title is required'),
  body('description').optional().trim(),
  body('priority').optional().isIn(['low', 'medium', 'high']).withMessage('Priority must be low, medium, or high'),
  body('status').optional().isIn(['todo', 'in-progress', 'completed']).withMessage('Status must be todo, in-progress, or completed'),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed', 
        errors: errors.array() 
      });
    }

    const { title, description, priority = 'medium', status = 'todo' } = req.body;
    
    const newTask = await createTask({
      userId: req.user.userId,
      title,
      description: description || '',
      priority,
      status
    });

    res.status(201).json({ 
      message: 'Task created successfully',
      task: newTask 
    });

  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get single task
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const task = await findTaskById(req.params.id, req.user.userId);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json({ task });

  } catch (error) {
    console.error('Fetch task error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Update task
router.put('/:id', authenticateToken, [
  body('title').optional().trim().isLength({ min: 1 }).withMessage('Title cannot be empty'),
  body('description').optional().trim(),
  body('priority').optional().isIn(['low', 'medium', 'high']).withMessage('Priority must be low, medium, or high'),
  body('status').optional().isIn(['todo', 'in-progress', 'completed']).withMessage('Status must be todo, in-progress, or completed'),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed', 
        errors: errors.array() 
      });
    }

    const updates = {};
    const { title, description, priority, status } = req.body;
    
    if (title !== undefined) updates.title = title;
    if (description !== undefined) updates.description = description;
    if (priority) updates.priority = priority;
    if (status) updates.status = status;

    const updatedTask = await updateTask(req.params.id, req.user.userId, updates);
    if (!updatedTask) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json({ 
      message: 'Task updated successfully',
      task: updatedTask 
    });

  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Delete task
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const deleted = await deleteTask(req.params.id, req.user.userId);
    if (!deleted) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json({ message: 'Task deleted successfully' });

  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;