const mongoose = require("mongoose");

const podcastSchema = mongoose.Schema({
  id: {
    type: String,
    reuire: true,
  },
  title: {
    type: String,
    reuire: true,
  },
  lecturer: {
    type: String,
    reuire: true,
  },
  audio: {
    type: String,
    reuire: true,
  },
  url: {
    type: String,
    reuire: true,
  },
  createdOn: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Podcast", podcastSchema);
