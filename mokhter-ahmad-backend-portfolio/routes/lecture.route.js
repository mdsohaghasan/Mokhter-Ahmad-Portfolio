const express = require("express");
const router = express.Router();

const { getAllLecture, getOneLecture, createLecture,  updateLecture, deleteLecture } = require("../controllers/lecture.controller");
// const verifyJWT = require("../middleware/auth");

router.get("/all", getAllLecture, );
router.get("/lecture/:id", getOneLecture);
router.post("/add", createLecture);
router.patch("/update/:id", updateLecture);
router.delete("/delete/:id", deleteLecture);

module.exports = router;

