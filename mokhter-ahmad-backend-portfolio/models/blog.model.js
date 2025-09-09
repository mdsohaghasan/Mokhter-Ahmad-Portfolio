const mongoose = require("mongoose");

const blogSchema = mongoose.Schema({
  id: {
    type: String,
    reuire: true,
  },
  title: {
    type: String,
    reuire: true,
  },
  author: {
    type: String,
    reuire: true,
  },
  category: {
    type: String,
    reuire: true,
  },
  url: {
    type: String,
    reuire: true,
  },
  des: {
    type: String,
    reuire: true,
  },
  date: {
    type: Date,
    default: Date.now,
  }
});

module.exports = mongoose.model("Blog", blogSchema);
