const Task = require('../models/Task');
const { success, error } = require('../utils/response');

exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.find()
      .populate('assigned_to')
      .populate('created_by');

    res.json(success('Tasks retrieved', tasks));
  } catch (err) {
    res.status(500).json(error(err.message));
  }
};

exports.createTask = async (req, res) => {
  try {
    const { title, description, site_id, assigned_to, priority, due_date } = req.body;

    // 1. Create task
    const task = new Task({
      title,
      description,
      site_id,
      assigned_to,
      priority,
      due_date,
      created_by: req.user.id,
    });

    // 2. Save task
    await task.save();

    // 3. RE-FETCH with populate (always works, no populate errors)
    const populatedTask = await Task.findById(task._id)
      .populate('assigned_to')
      .populate('created_by');

    res.status(201).json(success('Task created successfully', populatedTask));
  } catch (err) {
    res.status(500).json(error(err.message));
  }
};

exports.getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id)
      .populate('assigned_to')
      .populate('created_by');

    if (!task) {
      return res.status(404).json(error('Task not found'));
    }

    res.json(success('Task retrieved', task));
  } catch (err) {
    res.status(500).json(error(err.message));
  }
};

exports.updateTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )
      .populate('assigned_to')
      .populate('created_by');

    if (!task) {
      return res.status(404).json(error('Task not found'));
    }

    res.json(success('Task updated successfully', task));
  } catch (err) {
    res.status(500).json(error(err.message));
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json(error('Task not found'));
    }

    res.json(success('Task deleted successfully'));
  } catch (err) {
    res.status(500).json(error(err.message));
  }
};
