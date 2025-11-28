const User = require('../models/User');
const Notification = require('../models/Notification');

// Follow a user
const followUser = async (req, res) => {
  try {
    const { username } = req.params;
    const userId = req.userId;

    const userToFollow = await User.findOne({ username });
    if (!userToFollow) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (userToFollow._id.toString() === userId) {
      return res.status(400).json({ message: 'Cannot follow yourself' });
    }

    // Check if already following
    if (userToFollow.followers.includes(userId)) {
      return res.status(400).json({ message: 'Already following this user' });
    }

    // Add follow relationship
    userToFollow.followers.push(userId);
    await userToFollow.save();

    const currentUser = await User.findById(userId);
    currentUser.following.push(userToFollow._id);
    await currentUser.save();

    // Create notification
    const notification = new Notification({
      recipient: userToFollow._id,
      actor: userId,
      type: 'follow',
    });
    await notification.save();

    res.json({ message: 'Successfully followed user' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Unfollow a user
const unfollowUser = async (req, res) => {
  try {
    const { username } = req.params;
    const userId = req.userId;

    const userToUnfollow = await User.findOne({ username });
    if (!userToUnfollow) {
      return res.status(404).json({ message: 'User not found' });
    }

    userToUnfollow.followers = userToUnfollow.followers.filter(
      (id) => id.toString() !== userId
    );
    await userToUnfollow.save();

    const currentUser = await User.findById(userId);
    currentUser.following = currentUser.following.filter(
      (id) => id.toString() !== userToUnfollow._id.toString()
    );
    await currentUser.save();

    res.json({ message: 'Successfully unfollowed user' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get user profile
const getProfile = async (req, res) => {
  try {
    const { username } = req.params;
    const user = await User.findOne({ username })
      .populate('followers', 'username penName avatar')
      .populate('following', 'username penName avatar');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  followUser,
  unfollowUser,
  getProfile,
};
