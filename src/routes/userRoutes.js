const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/authenticate');
const {
  followUser,
  unfollowUser,
  getProfile,
} = require('../controllers/userController');

router.post('/:username/follow', authenticate, followUser);
router.delete('/:username/follow', authenticate, unfollowUser);
router.get('/:username', getProfile);

module.exports = router;
