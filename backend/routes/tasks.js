const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const protect = require('../middleware/authMiddleware');

// Get all tasks for logged in user
router.get('/', protect, async (req, res) => {
    try {
        const tasks = await Task.findAll({ 
            where: { userId: req.user.id },
            order: [['createdAt', 'DESC']]
        });
        res.json(tasks);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Create a task
router.post('/', protect, async (req, res) => {
    try {
        const { title, description, status, dueDate } = req.body;
        const newTask = await Task.create({
            userId: req.user.id,
            title,
            description,
            status,
            dueDate: dueDate || null
        });
        res.status(201).json(newTask);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Update a task
router.put('/:id', protect, async (req, res) => {
    try {
        const task = await Task.findByPk(req.params.id);
        if (!task) return res.status(404).json({ message: 'Task not found' });
        if (task.userId !== req.user.id) return res.status(401).json({ message: 'Unauthorized access' });

        await task.update(req.body);
        res.json(task);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Delete a task
router.delete('/:id', protect, async (req, res) => {
    try {
        const task = await Task.findByPk(req.params.id);
        if (!task) return res.status(404).json({ message: 'Task not found' });
        if (task.userId !== req.user.id) return res.status(401).json({ message: 'Unauthorized access' });

        await task.destroy();
        res.json({ message: 'Task removed successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;