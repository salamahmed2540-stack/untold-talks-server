const Like = require('../models/Like');
const Post = require('../models/Post');
const User = require('../models/User');
const Notification = require('../models/Notification');

// Like a post
const likePost = async (req, res) => {
  try {
    const { postId } = req.params;
    const userId = req.userId;

    // Check if already liked
    const existingLike = await Like.findOne({ user: userId, post: postId });
    if (existingLike) {
      return res.status(400).json({ message: 'Post already liked' });
    }

    const like = new Like({ user: userId, post: postId });
    await like.save();

    // Update post likes count
    const post = await Post.findByIdAndUpdate(
      postId,
      {
        $push: { likes: userId },
        $inc: { likesCount: 1 },
      },
      { new: true }
    );

    // Update author's totalLikesReceived
    await User.findByIdAndUpdate(post.author, {
      $inc: { totalLikesReceived: 1 },
    });

    // Create notification
    if (post.author.toString() !== userId) {
      const notification = new Notification({
        recipient: post.author,
        actor: userId,
        type: 'like',
        post: postId,
      });
      await notification.save();
    }

    res.json({ message: 'Post liked successfully', likesCount: post.likesCount });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Unlike a post
const unlikePost = async (req, res) => {
  try {
    const { postId } = req.params;
    const userId = req.userId;

    const like = await Like.findOneAndDelete({ user: userId, post: postId });
    if (!like) {
      return res.status(400).json({ message: 'Post not liked' });
    }

    const post = await Post.findByIdAndUpdate(
      postId,
      {
        $pull: { likes: userId },
        $inc: { likesCount: -1 },
      },
      { new: true }
    );

    // Update author's totalLikesReceived
    await User.findByIdAndUpdate(post.author, {
      $inc: { totalLikesReceived: -1 },
    });

    res.json({ message: 'Post unliked successfully', likesCount: post.likesCount });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  likePost,
  unlikePost,
};
