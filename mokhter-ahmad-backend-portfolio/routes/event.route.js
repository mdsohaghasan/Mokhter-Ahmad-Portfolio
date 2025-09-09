const express = require("express");
const router = express.Router();

const { getAllEvent, getOneEvent, createEvent,  updateEvent, deleteEvent } = require("../controllers/event.controller");
// const verifyJWT = require("../middleware/auth");


  // ==================================

router.get("/all", getAllEvent, );
router.get("/details/:id", getOneEvent);
router.post("/add", createEvent);
router.patch("/update/:id", updateEvent);
router.delete("/delete/:id", deleteEvent);

module.exports = router;

