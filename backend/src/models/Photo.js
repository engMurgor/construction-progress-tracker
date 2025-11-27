const mongoose = require('mongoose');

const photoSchema = new mongoose.Schema(
  {
    task_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Task',
    },
    progress_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Progress',
    },
    uploaded_by: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    url: {
      type: String,
      required: true,
    },
    public_id: {
      type: String,
      required: true,
    },
    description: String,
    location_tagged: String,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Photo', photoSchema);
