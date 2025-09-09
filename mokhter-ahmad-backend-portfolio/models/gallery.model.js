const mongoose = require("mongoose");

const gallerySchema = mongoose.Schema({
  id: {
    type: String,
    reuire: true,
  },
  url: {
    type: String,
    reuire: true,
  },
  caption: {
    type: String,
    reuire: true,
  },
  createdOn: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Gallery", gallerySchema);
