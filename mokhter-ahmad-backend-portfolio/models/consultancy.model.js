const mongoose = require("mongoose");

const consultancySchema = mongoose.Schema({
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
  email: {
    type: String,
    reuire: true,
  },
  category: {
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

module.exports = mongoose.model("Consultancy", consultancySchema);
