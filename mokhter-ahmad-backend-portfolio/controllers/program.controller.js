const { ObjectId } = require("mongodb");
const { v4: uuidv4 } = require("uuid");
const Program = require("../models/program.model");

// GET ALL USER API  ==================
const getAllProgram = async (req, res) => {
  try {
    const item = await Program.find();
    res.status(200).json(item);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// GET ONE USER API  ==================
const getOneProgram = async (req, res) => {
  try {
    const id = req.params.id;
    console.log(id);
    const query = { _id: new ObjectId(id) };
    const result = await Program.findOne(query);
    if (result) {
      res.status(200).send(result);
    } else {
      res.status(404).send({ message: "Item Not Found" });
    }
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// GET REGISTER POST API  ==================
const createProgram = async (req, res) => {
  try {
    const data = req.body;
    const newItem = new Program({
      id: uuidv4(),
      programAcceptance: "panding",
      programTitle: data.programTitle,
      programDate: data.programDate,
      startingLectureTime: data.startingLectureTime,
      endingLectureTime: data.endingLectureTime,
      lectureTopic: data.lectureTopic,
      applicants: data.applicants,
      applicantsNumber: data.applicantsNumber,
      googleMap: data.googleMap,
      placeName: data.placeName,
      district: data.district,
      policeStation: data.policeStation,
      village: data.village,
      venue: data.venue,
      venueDistance: data.venueDistance,
      guestsName: data.guestsName,
      collection: data.collection,
      presidentsName: data.presidentsName,
      presidentsNumber: data.presidentsNumber,
      volunteersNumber: data.volunteersNumber,
      chairmanPermission: data.chairmanPermission,
      policePermission: data.policePermission,
      totalProgram: data.totalProgram,
      lastDate: data.lastDate,
      lastProgramGguests: data.lastProgramGguests,
    });
    await newItem.save();
    return res.status(201).json(newItem);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// GET UPDATE API  ==================
const updateProgram = async (req, res) => {
  try {
    const data = req.body;
    const id = req.params.id;
    const filter = { _id: new ObjectId(id) };
    const options = { upsert: true };
    const updateDoc = {
      $set: {
        programAcceptance: "panding",
        programTitle: data.programTitle,
        programDate: data.programDate,
        startingLectureTime: data.startingLectureTime,
        endingLectureTime: data.endingLectureTime,
        lectureTopic: data.lectureTopic,
        applicants: data.applicants,
        applicantsNumber: data.applicantsNumber,
        googleMap: data.googleMap,
        placeName: data.placeName,
        district: data.district,
        policeStation: data.policeStation,
        village: data.village,
        venue: data.venue,
        venueDistance: data.venueDistance,
        guestsName: data.guestsName,
        fundCollection: data.fundCollection,
        presidentsName: data.presidentsName,
        presidentsNumber: data.presidentsNumber,
        volunteersNumber: data.volunteersNumber,
        chairmanPermission: data.chairmanPermission,
        policePermission: data.policePermission,
        totalProgram: data.totalProgram,
        lastDate: data.lastDate,
        lastProgramGguests: data.lastProgramGguests,
      },
    };
    const result = await Program.updateOne(filter, updateDoc, options);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// const updateProgram = async (req, res) => {
//   try {
//     const id = req.params.id;
//     const query = { _id: new ObjectId(id) };
//     const item = await Program.findOne(query);
//     item.name = req.body.name;
//     item.category = req.body.category;
//     await Program.save();
//     res.status(200).json(item);
//   } catch (error) {
//     res.status(500).send(error.message);
//   }
// };

// GET DELETE API  ==================
const deleteProgram = async (req, res) => {
  try {
    const id = req.params.id;
    const query = { _id: new ObjectId(id) };
    await Program.deleteOne(query);
    res.status(200).json({ message: "Item is Deleted" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

module.exports = { getAllProgram, getOneProgram, createProgram,  updateProgram, deleteProgram };
