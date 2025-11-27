const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema(
  {
    task_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Task',
      required: true,
    },
    submitted_by: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    progress_percentage: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    notes: String,
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
    },
    photos: [
      {
        url: String,
        public_id: String,
        uploaded_at: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    reviewed_by: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    review_notes: String,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Progress', progressSchema);
