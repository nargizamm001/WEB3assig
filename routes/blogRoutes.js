const express = require("express");
const controller = require("../controllers/blogController");

const router = express.Router();

router.post("/", controller.createBlog);
router.get("/", controller.getBlogs);
router.get("/:id", controller.getBlogById);
router.put("/:id", controller.updateBlog);
router.delete("/:id", controller.deleteBlog);

module.exports = router;
