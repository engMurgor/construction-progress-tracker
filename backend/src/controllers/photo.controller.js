const Photo = require('../models/Photo');
const { success, error } = require('../utils/response');

exports.uploadPhoto = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json(error('No file uploaded'));
    }

    const { task_id, progress_id, description, location_tagged } = req.body;

    const photo = new Photo({
      task_id,
      progress_id,
      uploaded_by: req.user.id,
      url: `/uploads/${req.file.filename}`,
      public_id: req.file.filename,
      description,
      location_tagged,
    });

    await photo.save();
    await photo.populate('uploaded_by');

    res.status(201).json(success('Photo uploaded successfully', photo));
  } catch (err) {
    res.status(500).json(error(err.message));
  }
};

exports.getPhotos = async (req, res) => {
  try {
    const photos = await Photo.find({ task_id: req.params.taskId }).populate('uploaded_by');
    res.json(success('Photos retrieved', photos));
  } catch (err) {
    res.status(500).json(error(err.message));
  }
};

exports.deletePhoto = async (req, res) => {
  try {
    const photo = await Photo.findByIdAndDelete(req.params.id);
    if (!photo) {
      return res.status(404).json(error('Photo not found'));
    }

    // TODO: Delete file from local storage or Cloudinary

    res.json(success('Photo deleted successfully'));
  } catch (err) {
    res.status(500).json(error(err.message));
  }
};
