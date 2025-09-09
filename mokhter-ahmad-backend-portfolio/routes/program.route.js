const express = require("express");
const router = express.Router();

const { getAllProgram, getOneProgram, createProgram,  updateProgram, deleteProgram } = require("../controllers/program.controller");
// const verifyJWT = require("../middleware/auth");

router.get("/all", getAllProgram, );
router.get("/details/:id", getOneProgram);
router.post("/add", createProgram);
router.patch("/update/:id", updateProgram);
router.delete("/delete/:id", deleteProgram);

module.exports = router;

