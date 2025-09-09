const express = require("express");
const router = express.Router();

const { getAllBook, getOneBook, createBook,  updateBook, deleteBook } = require("../controllers/book.controller");
// const verifyJWT = require("../middleware/auth");

router.get("/all", getAllBook, );
router.get("/details/:id", getOneBook);
router.post("/add", createBook);
router.patch("/update/:id", updateBook);
router.delete("/:id", deleteBook);

module.exports = router;

