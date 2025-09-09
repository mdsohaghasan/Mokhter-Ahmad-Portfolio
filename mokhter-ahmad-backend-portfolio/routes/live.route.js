const express = require("express");
const router = express.Router();

const { getAllLive, getOneLive, createLive,  updateLive, deleteLive } = require("../controllers/live.controller");
// const verifyJWT = require("../middleware/auth");

router.get("/live/all", getAllLive, );
router.get("/live/:id", getOneLive);
router.post("/add", createLive);
router.patch("/update/:id", updateLive);
router.delete("/delete/:id", deleteLive);

module.exports = router;


