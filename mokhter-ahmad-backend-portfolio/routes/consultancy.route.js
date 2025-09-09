const express = require("express");
const router = express.Router();

const { getAllConsultancy, getOneConsultancy, createConsultancy,  updateConsultancy, deleteConsultancy } = require("../controllers/consultancy.controller");
// const verifyJWT = require("../middleware/auth");

router.get("/all", getAllConsultancy, );
router.get("/details/:id", getOneConsultancy);
router.post("/add", createConsultancy);
router.patch("/update/:id", updateConsultancy);
router.delete("/delete/:id", deleteConsultancy);

module.exports = router;

