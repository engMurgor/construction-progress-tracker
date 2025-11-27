const express = require('express');
const router = express.Router();
const reportController = require('../controllers/report.controller');
const authMiddleware = require('../middleware/auth.middleware');
const roleMiddleware = require('../middleware/role.middleware');

router.get('/', authMiddleware, roleMiddleware(['admin', 'site_manager', 'client']), reportController.getReports);
router.get('/task/:taskId', authMiddleware, reportController.getTaskReport);
router.get('/progress/summary', authMiddleware, roleMiddleware(['admin', 'site_manager']), reportController.generateProgressReport);

module.exports = router;
