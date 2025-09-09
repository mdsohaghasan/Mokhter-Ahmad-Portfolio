const mongoose = require("mongoose");

const bookSchema = mongoose.Schema({
  id: {
    type: String,
    reuire: true,
  },
  title: {
    type: String,
    reuire: true,
  },
  url: {
    type: String,
    reuire: true,
  },
  author: {
    type: String,
    reuire: true,
  },
  createdOn: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Book", bookSchema);
