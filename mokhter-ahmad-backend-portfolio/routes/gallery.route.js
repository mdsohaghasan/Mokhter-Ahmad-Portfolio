const express = require("express");
const router = express.Router();

const { getAllGallery, getOneGallery, createGallery,  updateGallery, deleteGallery } = require("../controllers/gallery.controller");
// const verifyJWT = require("../middleware/auth");

router.get("/all", getAllGallery, );
router.get("/details/:id", getOneGallery);
router.post("/addGallery", createGallery);
router.patch("/update/:id", updateGallery);
router.delete("/delete/:id", deleteGallery);

module.exports = router;

