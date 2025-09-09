const mongoose = require("mongoose");

const eventSchema = mongoose.Schema({
  id: {
    type: String,
    reuire: true,
  },
  title: {
    type: String,
    reuire: true,
  },
  time: {
    type: String,
    reuire: true,
  },
  date: {
    type: String,
    reuire: true,
  },
  image: {
    type: String,
    reuire: true,
  },
  address: {
    type: String,
    reuire: true,                                                                                               
  },
  createdOn: {
    type: String,
    default: Date.now,
  },
},
{
  timestamps: true, // This option adds createdAt and updatedAt fields
}
);

module.exports = mongoose.model("Event", eventSchema);
