const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/authenticate');
const {
  createPost,
  getPost,
  getFeed,
  getExplore,
  deletePost,
} = require('../controllers/postController');
const { validatePost } = require('../middleware/validators');

router.post('/', authenticate, validatePost, createPost);
router.get('/:postId', getPost);
router.delete('/:postId', authenticate, deletePost);
router.get('/feed/home', authenticate, getFeed);
router.get('/explore/trending', getExplore);

module.exports = router;
