const Post = require('../models/Post');
const User = require('../models/User');
const Like = require('../models/Like');
const Notification = require('../models/Notification');

// Create post
const createPost = async (req, res) => {
  try {
    const { title, body, tags, emotionTags, isAnonymous } = req.body;
    const userId = req.userId;

    const post = new Post({
      title,
      body,
      author: userId,
      tags: tags || [],
      emotionTags: emotionTags || [],
      isAnonymous: isAnonymous || false,
    });

    await post.save();
    await post.populate('author', 'username penName avatar');

    res.status(201).json({
      message: 'Post created successfully',
      post,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single post
const getPost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.postId).populate(
      'author',
      'username penName avatar showRealName realName'
    );

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get user feed (posts from following)
const getFeed = async (req, res) => {
  try {
    const userId = req.userId;
    const page = req.query.page || 1;
    const limit = 10;

    const user = await User.findById(userId);
    const followingIds = user.following;

    const posts = await Post.find({ author: { $in: followingIds } })
      .populate('author', 'username penName avatar')
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip((page - 1) * limit);

    const total = await Post.countDocuments({
      author: { $in: followingIds },
    });

    res.json({
      posts,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get explore feed (trending + newest)
const getExplore = async (req, res) => {
  try {
    const page = req.query.page || 1;
    const limit = 10;
    const sortBy = req.query.sortBy || 'trending'; // 'trending' or 'newest'

    let sortOption = { likesCount: -1 };
    if (sortBy === 'newest') {
      sortOption = { createdAt: -1 };
    }

    const posts = await Post.find({ isPublished: true })
      .populate('author', 'username penName avatar')
      .sort(sortOption)
      .limit(limit)
      .skip((page - 1) * limit);

    const total = await Post.countDocuments({ isPublished: true });

    res.json({
      posts,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete post
const deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.postId);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    if (post.author.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await Post.findByIdAndDelete(req.params.postId);
    res.json({ message: 'Post deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createPost,
  getPost,
  getFeed,
  getExplore,
  deletePost,
};
