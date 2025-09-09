const mongoose = require("mongoose");

const contactSchema = mongoose.Schema({
  id: {
    type: String,
    reuire: true,
  },
  name: {
    type: String,
    reuire: true,
  },
  phone: {
    type: String,
    reuire: true,
  },
  subject: {
    type: String,
    reuire: true,
  },
  message: {
    type: String,
    reuire: true,
  },
  createdOn: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Contact", contactSchema);
