const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");

const {
  createPost,
  getPosts,
  likePost
} = require("../controllers/postController");

router.post("/", auth, upload.single("image"), createPost);
router.get("/", getPosts);
router.put("/like/:id", auth, likePost);

module.exports = router;