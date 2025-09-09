const { ObjectId } = require("mongodb");
const { v4: uuidv4 } = require("uuid");
const Lecture = require("../models/lecture.model");

// GET ALL USER API  ==================
const getAllLecture = async (req, res) => {
  try {
    const item = await Lecture.find();
    res.status(200).json(item);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// GET ONE USER API  ==================
const getOneLecture = async (req, res) => {
  try {
    const id = req.params.id;
    console.log(id);
    const query = { _id: new ObjectId(id) };
    const result = await Lecture.findOne(query);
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
const createLecture = async (req, res) => {
  try {
    const newItem = new Lecture({
      id: uuidv4(),
      title: req.body.title,
      url: req.body.url,
      category: req.body.category,
  });
    await newItem.save();
    return res.status(201).json(newItem);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// GET UPDATE API  ==================
const updateLecture = async (req, res) => {
  try {
    const data = req.body;
    const id = req.params.id;
    const filter = { _id: new ObjectId(id) };
    const options = { upsert: true };
    const updateDoc = {
      $set: {
        title: data.title,
        url: data.url,
        category: data.category,
      },
    };
    const result = await Lecture.updateOne(filter, updateDoc, options);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// const updateLecture = async (req, res) => {
//   try {
//     const id = req.params.id;
//     const query = { _id: new ObjectId(id) };
//     const item = await Lecture.findOne(query);
//     item.name = req.body.name;
//     item.category = req.body.category;
//     await Lecture.save();
//     res.status(200).json(item);
//   } catch (error) {
//     res.status(500).send(error.message);
//   }
// };

// GET DELETE API  ==================
const deleteLecture = async (req, res) => {
  try {
    const id = req.params.id;
    const query = { _id: new ObjectId(id) };
    await Lecture.deleteOne(query);
    res.status(200).json({ message: "Item is Deleted" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

module.exports = { getAllLecture, getOneLecture, createLecture,  updateLecture, deleteLecture };
