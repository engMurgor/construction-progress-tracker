const express = require('express');
const router = express.Router();
const progressController = require('../controllers/progress.controller');
const authMiddleware = require('../middleware/auth.middleware');
const roleMiddleware = require('../middleware/role.middleware');

router.get('/', authMiddleware, progressController.getProgress);
router.post('/', authMiddleware, roleMiddleware(['client', 'site_manager']), progressController.submitProgress);
router.put('/:id/approve', authMiddleware, roleMiddleware(['admin', 'site_manager']), progressController.approveProgress);
router.put('/:id/reject', authMiddleware, roleMiddleware(['admin', 'site_manager']), progressController.rejectProgress);

module.exports = router;
