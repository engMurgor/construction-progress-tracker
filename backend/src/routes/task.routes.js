const express = require('express');
const router = express.Router();
const taskController = require('../controllers/task.controller');
const authMiddleware = require('../middleware/auth.middleware');
const roleMiddleware = require('../middleware/role.middleware');

router.get('/', authMiddleware, taskController.getTasks);
router.post('/', authMiddleware, roleMiddleware(['admin', 'site_manager']), taskController.createTask);
router.get('/:id', authMiddleware, taskController.getTaskById);
router.put('/:id', authMiddleware, roleMiddleware(['admin', 'site_manager']), taskController.updateTask);
router.delete('/:id', authMiddleware, roleMiddleware(['admin']), taskController.deleteTask);

module.exports = router;
