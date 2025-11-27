const express = require('express');
const router = express.Router();
const photoController = require('../controllers/photo.controller');
const authMiddleware = require('../middleware/auth.middleware');
const roleMiddleware = require('../middleware/role.middleware');
const upload = require('../middleware/upload.middleware');

router.post('/upload', authMiddleware, roleMiddleware(['site_manager', 'admin']), upload.single('file'), photoController.uploadPhoto);
router.get('/task/:taskId', authMiddleware, photoController.getPhotos);
router.delete('/:id', authMiddleware, roleMiddleware(['site_manager', 'admin']), photoController.deletePhoto);

module.exports = router;
