const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const seedCommunities = require("./utils/seedCommunities");
const postRoutes = require("./routes/postRoutes");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const groupRoutes = require("./routes/groupRoutes");
const path = require("path");

const app = express();

// connect DB
connectDB().then(() => {
  seedCommunities();
});

// middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

// test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// routes
app.use("/api/posts", postRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/groups", groupRoutes);

// (temporary) test route
const Post = require("./models/Post");
app.get("/test-post", async (req, res) => {
  const post = await Post.create({
    title: "Test Post",
    content: "Backend is working!",
    author: "bhavana",
    tags: ["test"],
  });

  res.json(post);
});
app.get("/seed-posts", async (req, res) => {
  try {
    await Post.deleteMany(); // clear old data

    const posts = await Post.insertMany([
      {
        title: "The Art of Doing Nothing",
        content:
          "In a world obsessed with productivity, we often forget the value of simply being...",
        author: "mindful_wanderer",
        tags: ["philosophy", "mindfulness", "productivity"],
        upvotes: 342,
        commentCount: 45,
      },
      {
        title: "Why Digital Gardens are Replacing Blogs",
        content:
          "The chronological feed of a traditional blog forces a linear consumption...",
        author: "tech_philosopher",
        tags: ["technology", "writing", "web"],
        upvotes: 891,
        commentCount: 124,
      },
      {
        title: "Designing for Silence",
        content:
          "User interfaces have become increasingly loud. Notifications, badges...",
        author: "ui_minimalist",
        tags: ["design", "ux", "minimalism"],
        upvotes: 567,
        commentCount: 89,
      },
    ]);

    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
const commentRoutes = require("./routes/commentRoutes");

app.use("/api/comments", commentRoutes);
// server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});