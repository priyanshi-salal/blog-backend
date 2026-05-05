const Comment = require("../models/Comment");

exports.addComment = async (req, res) => {
  const comment = await Comment.create({
    text: req.body.text,
    post: req.body.postId,
    user: req.user,
  });

  res.json(comment);
};

exports.getComments = async (req, res) => {
  const comments = await Comment.find({ post: req.params.postId }).populate("user");
  res.json(comments);
};