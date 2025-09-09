const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
  id: {
    type: String,
    reuire: true,
  },
  programAcceptance: {
    type: String,
    reuire: true,
  },
  programTitle: {
    type: String,
    reuire: true,
  },
  programDate: {
    type: Date,
    reuire: true,
  },
  startingLectureTime: {
    type: Date,
    reuire: true,
  },
  endingLectureTime: {
    type: Date,
    reuire: true,
  },
  lectureTopic: {
    type: String,
    reuire: true,
  },
  applicants: {
    type: String,
    reuire: true,
  },
  applicantsNumber: {
    type: Number,
    reuire: true,
  },
  googleMap: {
    type: String
  },
  placeName: {
    type: String,
    reuire: true,
  },
  district: {
    type: String,
    reuire: true,
  },
  policeStation: {
    type: String,
    reuire: true,
  },
  village: {
    type: String,
    reuire: true,
  },
  venue: {
    type: String,
    reuire: true,
  },
  venueDistance: {
    type: String,
    reuire: true,
  },
  guestsName: {
    type: String,
    reuire: true,
  },
  fundCollection: {
    type: String,
    reuire: true,
  },
  presidentsName: {
    type: String,
    reuire: true,
  },
  presidentsNumber: {
    type: Number,
    reuire: true,
  },
  volunteersNumber: {
    type: Number,
    reuire: true,
  },
  chairmanPermission: {
    type: String,
    reuire: true,
  },
  policePermission: {
    type: String,
    reuire: true,
  },
  totalProgram: {
    type: String,
    reuire: true,
  },
  lastDate: {
    type: Date,    
    reuire: true,
  },
  lastProgramGguests: {
    type: String,
    reuire: true,
  },
  // createdOn: {
  //   type: Date,
  //   default: Date.now,
  // },
},
{
  timestamps: true, // This option adds createdAt and updatedAt fields
}
);

module.exports = mongoose.model("Program", userSchema);
