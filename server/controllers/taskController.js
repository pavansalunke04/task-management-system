const Task = require('../models/Task');

// GET /api/tasks?status=&priority=&search=&sort=
exports.getTasks = async (req, res, next) => {
  try {
    const { status, priority, search, sort } = req.query;
    const filter = { user: req.user._id };
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (search) filter.title = { $regex: search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };

    const sortMap = {
      newest: { createdAt: -1 },
      oldest: { createdAt: 1 },
      due: { dueDate: 1 },
    };
    const tasks = await Task.find(filter).sort(sortMap[sort] || sortMap.newest);
    res.json(tasks);
  } catch (err) { next(err); }
};

// GET /api/tasks/stats
exports.getStats = async (req, res, next) => {
  try {
    const tasks = await Task.find({ user: req.user._id });
    const now = new Date();
    res.json({
      total: tasks.length,
      todo: tasks.filter((t) => t.status === 'todo').length,
      inProgress: tasks.filter((t) => t.status === 'in-progress').length,
      done: tasks.filter((t) => t.status === 'done').length,
      overdue: tasks.filter((t) => t.dueDate && t.dueDate < now && t.status !== 'done').length,
    });
  } catch (err) { next(err); }
};

exports.createTask = async (req, res, next) => {
  try {
    const { user, _id, ...data } = req.body;
    const task = await Task.create({ ...data, user: req.user._id });
    res.status(201).json(task);
  } catch (err) { next(err); }
};

exports.updateTask = async (req, res, next) => {
  try {
    const { user, _id, ...updates } = req.body; // never allow changing owner
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      updates,
      { new: true, runValidators: true }
    );
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
  } catch (err) { next(err); }
};

exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Task deleted', id: task._id });
  } catch (err) { next(err); }
};
