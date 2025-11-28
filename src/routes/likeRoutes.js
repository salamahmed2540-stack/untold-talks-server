const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/authenticate');
const { likePost, unlikePost } = require('../controllers/likeController');

router.post('/:postId/like', authenticate, likePost);
router.delete('/:postId/like', authenticate, unlikePost);

module.exports = router;
