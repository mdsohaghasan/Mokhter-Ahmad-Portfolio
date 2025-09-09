const express = require("express");
const router = express.Router();

const { getAllQuotes, getOneQuotes, createQuotes,  updateQuotes, deleteQuotes } = require("../controllers/quotes.controller");
// const verifyJWT = require("../middleware/auth");

router.get("/all", getAllQuotes, );
router.get("/quotes/:id", getOneQuotes);
router.post("/add", createQuotes);
router.patch("/update/:id", updateQuotes);
router.delete("/delete/:id", deleteQuotes);

module.exports = router;





