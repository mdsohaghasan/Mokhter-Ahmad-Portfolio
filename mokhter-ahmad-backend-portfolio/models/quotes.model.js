const mongoose = require("mongoose");

const quotesSchema = mongoose.Schema({
  id: {
    type: String,
    reuire: true,
  },
  url: {
    type: String,
    reuire: true,
  },
  text: {
    type: String,
    reuire: true,
  },
  name: {
    type: String,
    reuire: true,
  },
  createdOn: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Quotes", quotesSchema);




