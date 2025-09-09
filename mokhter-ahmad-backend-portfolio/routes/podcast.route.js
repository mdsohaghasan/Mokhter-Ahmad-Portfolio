const express = require("express");
const router = express.Router();

const { getAllPodcast, getOnePodcast, createPodcast,  updatePodcast, deletePodcast } = require("../controllers/podcast.controller");
// const verifyJWT = require("../middleware/auth");

router.get("/all", getAllPodcast, );
router.get("/details/:id", getOnePodcast);
router.post("/add", createPodcast);
router.patch("/update/:id", updatePodcast);
router.delete("/delete/:id", deletePodcast);

module.exports = router;

