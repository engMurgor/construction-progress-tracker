const Progress = require('../models/Progress');
const Task = require('../models/Task');
const { success, error } = require('../utils/response');

exports.getProgress = async (req, res) => {
  try {
    const progress = await Progress.find()
      .populate('task_id')
      .populate('submitted_by')
      .populate('reviewed_by');
    res.json(success('Progress records retrieved', progress));
  } catch (err) {
    res.status(500).json(error(err.message));
  }
};

exports.submitProgress = async (req, res) => {
  try {
    const { task_id, progress_percentage, notes, photos } = req.body;

    const task = await Task.findById(task_id);
    if (!task) {
      return res.status(404).json(error('Task not found'));
    }

    const progress = new Progress({
      task_id,
      submitted_by: req.user.id,
      progress_percentage,
      notes,
      photos,
    });

    await progress.save();
    await progress.populate('task_id').populate('submitted_by');

    res.status(201).json(success('Progress submitted successfully', progress));
  } catch (err) {
    res.status(500).json(error(err.message));
  }
};

exports.approveProgress = async (req, res) => {
  try {
    const { review_notes } = req.body;

    const progress = await Progress.findByIdAndUpdate(
      req.params.id,
      {
        status: 'approved',
        reviewed_by: req.user.id,
        review_notes,
      },
      { new: true }
    )
      .populate('task_id')
      .populate('submitted_by');

    if (!progress) {
      return res.status(404).json(error('Progress record not found'));
    }

    // Update task progress
    await Task.findByIdAndUpdate(progress.task_id, {
      progress_percentage: progress.progress_percentage,
    });

    res.json(success('Progress approved', progress));
  } catch (err) {
    res.status(500).json(error(err.message));
  }
};

exports.rejectProgress = async (req, res) => {
  try {
    const { review_notes } = req.body;

    const progress = await Progress.findByIdAndUpdate(
      req.params.id,
      {
        status: 'rejected',
        reviewed_by: req.user.id,
        review_notes,
      },
      { new: true }
    )
      .populate('task_id')
      .populate('submitted_by');

    if (!progress) {
      return res.status(404).json(error('Progress record not found'));
    }

    res.json(success('Progress rejected', progress));
  } catch (err) {
    res.status(500).json(error(err.message));
  }
};
