const express = require("express");
const router = express.Router();

const { getAllBlog, getOneBlog, createBlog,  updateBlog, deleteBlog } = require("../controllers/blog.controller");
// const verifyJWT = require("../middleware/auth");

router.get("/all", getAllBlog, );
router.get("/:id", getOneBlog);
router.post("/add", createBlog);
router.patch("/update/:id", updateBlog);
router.delete("/delete/:id", deleteBlog);

module.exports = router;

