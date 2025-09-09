const mongoose = require("mongoose");

const LiveSchema = mongoose.Schema({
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
  // category: {
  //   type: String,
  //   reuire: true,
  // },
  createdOn: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Live", LiveSchema);


