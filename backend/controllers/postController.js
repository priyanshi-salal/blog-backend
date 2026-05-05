const Post = require("../models/Post");

// create post
exports.createPost = async (req, res) => {
  try {
    const post = await Post.create({
      title: req.body.title,
      content: req.body.content,
      image: req.file ? req.file.filename : "",
      user: req.user,
    });

    res.json(post);
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Server Error" });
  }
};

// get all posts
exports.getPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("user", "name email")
      .populate("likes", "name");

    res.json(posts);
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Server Error" });
  }
};

// like / unlike post
exports.likePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) return res.status(404).json({ msg: "Post not found" });

    if (post.likes.includes(req.user)) {
      post.likes.pull(req.user);
      await post.save();
      return res.json({ msg: "Post unliked", post });
    }

    post.likes.push(req.user);
    await post.save();

    res.json({ msg: "Post liked", post });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Server Error" });
  }
};