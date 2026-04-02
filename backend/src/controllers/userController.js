const User = require('../models/User');
const Post = require('../models/Post');

exports.getPublicProfile = async (req, res) => {
  const { username } = req.params;

  try {
    const user = await User.findOne({ username })
      .select('-password -email -verificationToken -resetPasswordToken')
      .populate({
        path: 'joinedGroups',
        select: 'name description'
      });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Explicitly fetch posts by this user
    const posts = await Post.find({ author: user._id })
      .populate('author', 'username profilePicture')
      .populate('group', 'name')
      .sort({ createdAt: -1 });

    res.json({
      user,
      posts
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
