const express = require("express");
const router = express.Router();
const Comment = require("../models/Comment");

// GET comments for a post
router.get("/:postId", async (req, res) => {
  try {
    const comments = await Comment.find({ postId: req.params.postId })
      .sort({ createdAt: -1 });

    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// CREATE comment
router.post("/", async (req, res) => {
  try {
    const { postId, content, author, parentId } = req.body;

    const comment = new Comment({
      postId,
      content,
      author,
      parentId: parentId || null,
    });

    const saved = await comment.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;