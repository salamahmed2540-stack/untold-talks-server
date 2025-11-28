const express = require('express');
const router = express.Router();
const {
  getNotifications,
  markAsRead,
  markAllAsRead,
  getUnreadCount,
} = require('../controllers/notificationController');
const authenticate = require('../middleware/authenticate');

router.use(authenticate);

router.get('/', getNotifications);
router.get('/unread/count', getUnreadCount);
router.patch('/:notificationId/read', markAsRead);
router.patch('/read/all', markAllAsRead);

module.exports = router;
