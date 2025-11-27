const Task = require('../models/Task');
const Progress = require('../models/Progress');
const { success, error } = require('../utils/response');

exports.getReports = async (req, res) => {
  try {
    const { site_id, startDate, endDate } = req.query;

    let query = {};
    if (site_id) query.site_id = site_id;
    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) query.createdAt.$gte = new Date(startDate);
      if (endDate) query.createdAt.$lte = new Date(endDate);
    }

    const tasks = await Task.find(query).populate('assigned_to').populate('created_by');
    const progress = await Progress.find(query)
      .populate('task_id')
      .populate('submitted_by')
      .populate('reviewed_by');

    res.json(
      success('Reports retrieved', {
        tasks_count: tasks.length,
        progress_count: progress.length,
        tasks,
        progress,
      })
    );
  } catch (err) {
    res.status(500).json(error(err.message));
  }
};

exports.getTaskReport = async (req, res) => {
  try {
    const task = await Task.findById(req.params.taskId)
      .populate('assigned_to')
      .populate('created_by');

    if (!task) {
      return res.status(404).json(error('Task not found'));
    }

    const progressRecords = await Progress.find({ task_id: req.params.taskId })
      .populate('submitted_by')
      .populate('reviewed_by');

    res.json(
      success('Task report retrieved', {
        task,
        progress_records: progressRecords,
      })
    );
  } catch (err) {
    res.status(500).json(error(err.message));
  }
};

exports.generateProgressReport = async (req, res) => {
  try {
    const { site_id, startDate, endDate } = req.query;

    let query = { status: 'approved' };
    if (site_id) query.site_id = site_id;
    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) query.createdAt.$gte = new Date(startDate);
      if (endDate) query.createdAt.$lte = new Date(endDate);
    }

    const progressRecords = await Progress.find(query)
      .populate('task_id')
      .populate('submitted_by')
      .populate('reviewed_by');

    const totalProgress =
      progressRecords.length > 0
        ? (progressRecords.reduce((sum, p) => sum + p.progress_percentage, 0) /
            progressRecords.length)
          .toFixed(2)
        : 0;

    res.json(
      success('Progress report generated', {
        total_records: progressRecords.length,
        average_progress: totalProgress,
        records: progressRecords,
      })
    );
  } catch (err) {
    res.status(500).json(error(err.message));
  }
};
