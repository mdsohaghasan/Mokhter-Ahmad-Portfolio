const express = require("express");
const router = express.Router();

const { getAllContact, getOneContact, createContact,  updateContact, deleteContact } = require("../controllers/contact.controller");
// const verifyJWT = require("../middleware/auth");

router.get("/all", getAllContact, );
router.get("/details/:id", getOneContact);
router.post("/add", createContact);
router.patch("/update/:id", updateContact);
router.delete("/delete/:id", deleteContact);

module.exports = router;

