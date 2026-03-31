const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    author: {
      type: String, // later we’ll replace with User reference
      required: true,
    },
    tags: [String],

    upvotes: {
      type: Number,
      default: 0,
    },

    commentCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true, // gives createdAt automatically
  }
);

module.exports = mongoose.model("Post", postSchema);